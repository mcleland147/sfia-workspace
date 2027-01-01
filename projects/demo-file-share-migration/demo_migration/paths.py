"""Résolution et confinement des chemins dans le workspace de démonstration."""

from __future__ import annotations

import os
import re
from pathlib import Path
from typing import Iterable, Tuple

UNC_RE = re.compile(r"^\\\\")
NETWORK_RE = re.compile(r"^(smb:|nfs:|ftp:|http:|https:)")

FORBIDDEN_PREFIXES = (
    "/etc",
    "/usr",
    "/System",
    "/Library",
    "/Applications",
)


class PathConfinementError(ValueError):
    """Chemin hors périmètre autorisé."""


def is_unc(path: str) -> bool:
    return bool(UNC_RE.match(path.strip()))


def is_network_uri(path: str) -> bool:
    return bool(NETWORK_RE.match(path.strip().lower()))


def resolve_confined(raw: str, allowed_roots: Iterable[Path]) -> Path:
    """Résout un chemin et vérifie qu'il reste sous une racine autorisée."""
    if not raw or not str(raw).strip():
        raise PathConfinementError("Chemin vide.")
    text = str(raw).strip()
    if is_unc(text) or is_network_uri(text):
        raise PathConfinementError(f"Chemin réseau ou UNC refusé : {text!r}")

    roots = [Path(r).resolve() for r in allowed_roots]
    if not roots:
        raise PathConfinementError("Aucune racine autorisée configurée.")

    candidate = Path(text).expanduser()
    if not candidate.is_absolute():
        candidate = (roots[0] / candidate).resolve()
    else:
        candidate = candidate.resolve()

    for root in roots:
        try:
            candidate.relative_to(root)
            return candidate
        except ValueError:
            continue

    for forbidden in FORBIDDEN_PREFIXES:
        if str(candidate).startswith(forbidden + os.sep) or str(candidate) == forbidden:
            raise PathConfinementError(f"Chemin système refusé : {candidate}")
    raise PathConfinementError(
        f"Chemin hors workspace autorisé : {candidate} (racines : {', '.join(str(r) for r in roots)})"
    )


def ensure_subdir(parent: Path, name: str) -> Path:
    path = parent / name
    path.mkdir(parents=True, exist_ok=True)
    return path


def relative_share_path(share: str, relative: str) -> str:
    """Normalise un chemin relatif de partage (séparateur backslash métier → posix local)."""
    rel = relative.replace("\\", "/").lstrip("/")
    return f"{share}/{rel}" if rel else share