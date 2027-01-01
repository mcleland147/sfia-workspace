"""Interface en ligne de commande."""

from __future__ import annotations

import argparse
import json
import sys
import uuid
from pathlib import Path

from . import __version__
from .app_config import init_app_config, switch_to_target
from .config import DemoConfig
from .copy_sync import run_precopy_all, run_wave_sync
from .generate import generate_fixtures
from .inventory import inventory_source, scan_tree
from .paths import PathConfinementError, resolve_confined
from .precheck import run_precheck
from .report import build_synthesis, write_reports
from .rights import evaluate_rights
from .rollback import (
    rollback_after_business_writes,
    rollback_before_business_writes,
    simulate_post_bascule_business_write,
)


def _project_root() -> Path:
    return Path(__file__).resolve().parents[1]


def cmd_precheck(args: argparse.Namespace) -> int:
    cfg = DemoConfig.load_file(_project_root(), Path(args.config))
    bad_paths = [args.reject_path] if args.reject_path else []
    result = run_precheck(cfg, extra_paths=bad_paths)
    print(json.dumps({"ok": result.ok, "tools": result.tools, "checks": result.checks}, indent=2))
    return 0 if result.ok else 2


def cmd_run_demo(args: argparse.Namespace) -> int:
    project = _project_root()
    cfg = DemoConfig.load_file(project, Path(args.config))
    run_id = args.run_id or uuid.uuid4().hex[:12]

    pre = run_precheck(cfg)
    data_refs_ok = all(c["status"] == "PASS" for c in pre.checks if c["name"].startswith("data_ref"))
    if not pre.ok:
        print("Précontrôle en échec.", file=sys.stderr)
        return 2

    gen = generate_fixtures(cfg, run_id)
    if not gen.ok:
        return 2

    src_inv = inventory_source(cfg, run_id)
    baseline_source = scan_tree(cfg.source_root)

    init_app_config(cfg)

    precopy = run_precopy_all(cfg, run_id)
    if not precopy.ok:
        print("Précopie : contrôle d'intégrité bloquant en échec.", file=sys.stderr)
        print(json.dumps({"comparison": precopy.comparison}, indent=2), file=sys.stderr)
        return 2
    wave_results = []
    all_sync_ok = True
    for idx in range(3):
        wr = run_wave_sync(cfg, idx, run_id)
        wave_results.append({"wave": idx, "ok": wr.ok, "comparison": wr.comparison})
        all_sync_ok = all_sync_ok and wr.ok
        if not wr.ok:
            print(f"Synchronisation vague {idx} : contrôle bloquant en échec.", file=sys.stderr)
            print(json.dumps({"comparison": wr.comparison}, indent=2), file=sys.stderr)
            return 2

    switch_to_target(cfg, run_id)
    rights = evaluate_rights(cfg, run_id)

    rb1 = rollback_before_business_writes(cfg, run_id)
    switch_to_target(cfg, run_id + "-b2")
    simulate_post_bascule_business_write(cfg, run_id)
    rb2 = rollback_after_business_writes(cfg, run_id)

    source_unchanged = scan_tree(cfg.source_root)
    from .inventory import compare_inventories

    src_preserved = compare_inventories(baseline_source, source_unchanged)

    sections = {
        "precheck": {"ok": pre.ok, "data_refs_ok": "satisfait" if data_refs_ok else "non_satisfait"},
        "generation": gen.summary(),
        "precopy_ok": precopy.ok,
        "waves": wave_results,
        "sync_all_ok": precopy.ok and all_sync_ok,
        "rights_ok": rights["ok"],
        "rollback_before": {"ok": rb1.ok, "proof": str(rb1.proof_path)},
        "rollback_after": {"ok": rb2.ok, "stopped": rb2.stopped, "proof": str(rb2.proof_path)},
        "rollback_ok": rb1.ok and rb2.ok and rb2.stopped,
        "source_preserved": src_preserved["ok"],
        "source_entry_count": len(src_inv.entries),
        "tests_status": "voir tests/run_tests.sh",
    }
    synthesis = build_synthesis(cfg, run_id, sections)
    report_path = write_reports(cfg, run_id, synthesis)
    print(json.dumps({"ok": True, "run_id": run_id, "report": str(report_path)}, indent=2))
    return 0


def cmd_validate_config(args: argparse.Namespace) -> int:
    try:
        cfg = DemoConfig.load_file(_project_root(), Path(args.config))
        resolve_confined(str(cfg.workspace_root), cfg.allowed_roots())
        print(json.dumps({"ok": True, "config": cfg.to_public_dict()}, indent=2))
        return 0
    except (ValueError, PathConfinementError) as exc:
        print(json.dumps({"ok": False, "error": str(exc)}), file=sys.stderr)
        return 2


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Démonstration locale fictive — migration des partages (scénario 03)."
    )
    parser.add_argument("--version", action="version", version=__version__)
    sub = parser.add_subparsers(dest="command", required=True)

    p_pre = sub.add_parser("precheck", help="Précontrôles avant écriture")
    p_pre.add_argument("--config", required=True, help="Fichier JSON de configuration")
    p_pre.add_argument("--reject-path", help="Chemin supplémentaire à tester")
    p_pre.set_defaults(func=cmd_precheck)

    p_cfg = sub.add_parser("validate-config", help="Valider une configuration")
    p_cfg.add_argument("--config", required=True)
    p_cfg.set_defaults(func=cmd_validate_config)

    p_run = sub.add_parser("run-demo", help="Exécuter la démonstration complète")
    p_run.add_argument("--config", required=True)
    p_run.add_argument("--run-id", help="Identifiant d'exécution")
    p_run.set_defaults(func=cmd_run_demo)

    return parser


def main(argv=None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())