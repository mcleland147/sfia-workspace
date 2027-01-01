#!/usr/bin/env python3
"""Tests positifs et négatifs — démonstration migration partages."""

from __future__ import annotations

import json
import shutil
import sys
import tempfile
import unittest
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECT))

from demo_migration.config import DemoConfig, load_example_config
from demo_migration.copy_sync import run_precopy_all, run_wave_sync
from demo_migration.fixtures import EXPECTED_TOTAL_FILES, fixture_catalog
from demo_migration.generate import generate_fixtures
from demo_migration.inventory import compare_inventories, scan_tree
from demo_migration.paths import PathConfinementError, resolve_confined
from demo_migration.precheck import run_precheck
from demo_migration.rollback import (
    rollback_after_business_writes,
    rollback_before_business_writes,
    simulate_post_bascule_business_write,
)
from demo_migration.inventory import compare_inventories, scan_tree


class DemoMigrationTests(unittest.TestCase):
    def setUp(self) -> None:
        self._tmp = tempfile.mkdtemp(prefix="demo-fsm-")
        self.workspace = Path(self._tmp) / "ws"
        self.cfg = load_example_config(PROJECT, self.workspace)

    def tearDown(self) -> None:
        shutil.rmtree(self._tmp, ignore_errors=True)

    def test_fixture_catalog_count(self) -> None:
        self.assertEqual(len(fixture_catalog()), EXPECTED_TOTAL_FILES)

    def test_generate_deterministic_hashes(self) -> None:
        run_id = "test1"
        g1 = generate_fixtures(self.cfg, run_id)
        inv1 = {e["path"]: e["sha256"] for e in g1.files}
        shutil.rmtree(self.cfg.source_root)
        self.cfg.source_root.mkdir(parents=True, exist_ok=True)
        g2 = generate_fixtures(self.cfg, run_id + "b")
        inv2 = {e["path"]: e["sha256"] for e in g2.files}
        self.assertEqual(inv1, inv2)

    def test_precheck_rejects_unc(self) -> None:
        pre = run_precheck(self.cfg)
        unc_checks = [c for c in pre.checks if c["name"] == "reject_unc_destination"]
        self.assertTrue(unc_checks)
        self.assertTrue(all(c["status"] == "PASS" for c in unc_checks))

    def test_path_confinement_negative(self) -> None:
        roots = [self.workspace.resolve()]
        with self.assertRaises(PathConfinementError):
            resolve_confined("/etc/passwd", roots)
        with self.assertRaises(PathConfinementError):
            resolve_confined(r"\\FS-CIBLE-DEMO\Commun", roots)

    def test_sync_preserves_source(self) -> None:
        run_id = "sync"
        generate_fixtures(self.cfg, run_id)
        baseline = scan_tree(self.cfg.source_root)
        run_precopy_all(self.cfg, run_id)
        for w in range(3):
            run_wave_sync(self.cfg, w, run_id)
        after = scan_tree(self.cfg.source_root)
        cmp = compare_inventories(baseline, after)
        self.assertTrue(cmp["ok"], cmp)

    def test_sync_conflict_stops(self) -> None:
        run_id = "conflict"
        generate_fixtures(self.cfg, run_id)
        tgt = self.cfg.share_target("Commun") / "Information/bienvenue.txt"
        tgt.parent.mkdir(parents=True, exist_ok=True)
        tgt.write_text("conflit intentional\n", encoding="utf-8")
        with self.assertRaises(RuntimeError):
            run_precopy_all(self.cfg, run_id)

    def test_malformed_config(self) -> None:
        bad = self.workspace / "bad.json"
        bad.write_text('"not an object"', encoding="utf-8")
        with self.assertRaises(ValueError):
            DemoConfig.load_file(PROJECT, bad)

    def test_integrity_extra_files_fail(self) -> None:
        run_id = "extra"
        generate_fixtures(self.cfg, run_id)
        run_precopy_all(self.cfg, run_id)
        extra = self.cfg.share_target("Commun") / "Information/fichier_supplementaire.txt"
        extra.write_text("extra\n", encoding="utf-8")
        cmp = compare_inventories(scan_tree(self.cfg.source_root), scan_tree(self.cfg.target_root))
        self.assertIn("Commun/Information/fichier_supplementaire.txt", cmp["extra_on_target"])
        self.assertFalse(cmp["ok"])
        with self.assertRaises(RuntimeError):
            run_wave_sync(self.cfg, 0, run_id)

    def test_precopy_preserves_empty_dirs_on_target(self) -> None:
        run_id = "emptydirs"
        generate_fixtures(self.cfg, run_id)
        run_precopy_all(self.cfg, run_id)
        for rel in ("Dossier vide", "Espace Nom/sous-dossier vide"):
            tgt = self.cfg.share_target("Commun") / rel
            self.assertTrue(tgt.is_dir(), rel)
            self.assertTrue((tgt / ".demo_empty_dir").is_file(), rel)

    def test_rollback_detects_business_write_before_abort(self) -> None:
        from demo_migration.app_config import init_app_config

        run_id = "biz"
        generate_fixtures(self.cfg, run_id)
        init_app_config(self.cfg)
        simulate_post_bascule_business_write(self.cfg, run_id)
        r = rollback_after_business_writes(self.cfg, run_id)
        self.assertTrue(r.stopped)
        self.assertTrue(r.preserved)
        proof = json.loads(r.proof_path.read_text(encoding="utf-8"))
        self.assertTrue(proof["business_file_preserved"])

    def test_rollback_scenarios(self) -> None:
        from demo_migration.app_config import init_app_config, switch_to_target

        run_id = "rb"
        generate_fixtures(self.cfg, run_id)
        run_precopy_all(self.cfg, run_id)
        init_app_config(self.cfg)
        switch_to_target(self.cfg, run_id)
        r1 = rollback_before_business_writes(self.cfg, run_id)
        self.assertTrue(r1.ok)
        simulate_post_bascule_business_write(self.cfg, run_id)
        r2 = rollback_after_business_writes(self.cfg, run_id)
        self.assertTrue(r2.stopped)
        self.assertTrue(r2.preserved)
        proof = json.loads(r2.proof_path.read_text(encoding="utf-8"))
        self.assertEqual(proof["automatic_rollback"], "refuse")


if __name__ == "__main__":
    unittest.main()