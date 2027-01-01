"""Règles métier V1 : rapprochements, indicateurs, anomalies, retards."""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, datetime
from typing import Dict, List, Optional, Tuple


def normalize_serial(raw: str) -> str:
    return raw.strip().upper()


def parse_date(value: str, context: str) -> date:
    try:
        return datetime.strptime(value.strip(), "%Y-%m-%d").date()
    except ValueError as exc:
        raise ValueError(f"Date invalide ({context}) : {value!r}") from exc


STATUTS_VALIDES = frozenset({"GERE", "NON_GERE"})


@dataclass
class IntuneObservation:
    id_intune: str
    numero_serie_brut: str
    serie_norm: str
    statut_gestion: str
    derniere_synchronisation: Optional[date]
    ligne_source: int


@dataclass
class Anomalie:
    categorie: str
    description: str
    id_poste: str = ""
    numero_serie: str = ""
    site: str = ""
    id_intune: str = ""


@dataclass
class PosteRegistre:
    id_poste: str
    numero_serie: str
    serie_norm: str
    site: str
    systeme_exploitation: str
    vague: str
    date_cible: date
    statut: str
    id_intune: str
    derniere_synchronisation: Optional[date]
    en_retard: bool


@dataclass
class PlanningEntry:
    site: str
    vague: str
    date_cible: date
    responsable: str


@dataclass
class IndicateursLigne:
    libelle: str
    inventorie: int
    gere: int
    non_gere: int
    absent: int
    restant: int
    taux_deploiement: Optional[float]


@dataclass
class ReportingResult:
    date_reference: date
    registre: List[PosteRegistre] = field(default_factory=list)
    anomalies: List[Anomalie] = field(default_factory=list)
    retards: List[PosteRegistre] = field(default_factory=list)
    planning: List[PlanningEntry] = field(default_factory=list)
    indicateur_global: Optional[IndicateursLigne] = None
    indicateurs_site: List[IndicateursLigne] = field(default_factory=list)
    indicateurs_vague: List[IndicateursLigne] = field(default_factory=list)


def _observation_key(obs: IntuneObservation) -> Tuple[str, str, str]:
    sync = obs.derniere_synchronisation.isoformat() if obs.derniere_synchronisation else ""
    return (obs.statut_gestion, sync, obs.id_intune)


def build_indicateurs(postes: List[PosteRegistre], libelle: str) -> IndicateursLigne:
    inv = len(postes)
    gere = sum(1 for p in postes if p.statut == "GERE")
    non_gere = sum(1 for p in postes if p.statut == "NON_GERE")
    absent = sum(1 for p in postes if p.statut == "ABSENT")
    restant = non_gere + absent
    taux = (gere / inv) if inv else None
    return IndicateursLigne(
        libelle=libelle,
        inventorie=inv,
        gere=gere,
        non_gere=non_gere,
        absent=absent,
        restant=restant,
        taux_deploiement=taux,
    )


def process_reporting(
    inventaire_rows: List[Dict[str, str]],
    intune_rows: List[Dict[str, str]],
    planning_rows: List[Dict[str, str]],
    date_reference: date,
) -> ReportingResult:
    anomalies: List[Anomalie] = []

    # — inventaire : clés et unicité —
    serial_to_posts: Dict[str, List[Dict[str, str]]] = {}
    for idx, row in enumerate(inventaire_rows, start=2):
        sn = normalize_serial(row["numero_serie"])
        if not sn:
            raise ValueError(
                f"Clé inventaire invalide (numero_serie vide) ligne {idx} : id_poste={row.get('id_poste')}"
            )
        serial_to_posts.setdefault(sn, []).append(row)
    for sn, posts in serial_to_posts.items():
        if len(posts) > 1:
            ids = ", ".join(p["id_poste"] for p in posts)
            raise ValueError(
                f"Clé inventaire dupliquée après normalisation {sn!r} : postes {ids}"
            )

    sites_inventaire = {row["site"] for row in inventaire_rows}

    # — planning : une entrée par site inventorié —
    planning_by_site: Dict[str, PlanningEntry] = {}
    for row in planning_rows:
        site = row["site"].strip()
        if site in planning_by_site:
            raise ValueError(f"Planning ambigu : site {site!r} présent plusieurs fois")
        planning_by_site[site] = PlanningEntry(
            site=site,
            vague=row["vague"].strip(),
            date_cible=parse_date(row["date_cible"], f"planning {site}"),
            responsable=row["responsable"].strip(),
        )
    for site in sorted(sites_inventaire):
        if site not in planning_by_site:
            raise ValueError(f"Planning manquant pour le site inventorié : {site!r}")
    extra_sites = set(planning_by_site) - sites_inventaire
    if extra_sites:
        raise ValueError(
            f"Planning ambigu ou hors périmètre : sites sans inventaire {sorted(extra_sites)}"
        )

    planning_list = [planning_by_site[s] for s in sorted(planning_by_site)]

    # — Intune : anomalies série vide, inconnues, doublons, contradictions —
    observations_by_serial: Dict[str, List[IntuneObservation]] = {}
    for idx, row in enumerate(intune_rows, start=2):
        brut = row["numero_serie"]
        sn = normalize_serial(brut)
        statut = row["statut_gestion"].strip()
        sync_raw = row["derniere_synchronisation"].strip()
        sync = parse_date(sync_raw, f"intune ligne {idx}") if sync_raw else None

        if not sn:
            anomalies.append(
                Anomalie(
                    categorie="SERIE_VIDE",
                    description=f"Ligne Intune sans numéro de série (ligne {idx})",
                    id_intune=row["id_intune"],
                )
            )
            continue

        if statut not in STATUTS_VALIDES:
            raise ValueError(
                f"Donnée indispensable invalide : statut_gestion {statut!r} "
                f"(ligne {idx}, série {sn})"
            )

        obs = IntuneObservation(
            id_intune=row["id_intune"],
            numero_serie_brut=brut,
            serie_norm=sn,
            statut_gestion=statut,
            derniere_synchronisation=sync,
            ligne_source=idx,
        )
        observations_by_serial.setdefault(sn, []).append(obs)

    retained: Dict[str, IntuneObservation] = {}
    for sn, group in observations_by_serial.items():
        statuts = {o.statut_gestion for o in group}
        if len(statuts) > 1:
            detail = "; ".join(
                f"{o.id_intune}={o.statut_gestion}" for o in group
            )
            raise ValueError(
                f"Observations Intune contradictoires pour la série {sn!r} : {detail}"
            )
        keys = [_observation_key(o) for o in group]
        unique_keys = set(keys)
        if len(group) > 1:
            if len(unique_keys) == 1:
                anomalies.append(
                    Anomalie(
                        categorie="DOUBLON_INTUNE",
                        description=(
                            f"Observations Intune identiques dupliquées pour la série {sn} "
                            f"({len(group)} lignes)"
                        ),
                        numero_serie=sn,
                    )
                )
                retained[sn] = group[0]
            else:
                anomalies.append(
                    Anomalie(
                        categorie="DOUBLON_INTUNE",
                        description=(
                            f"Plusieurs observations Intune pour la série {sn} "
                            f"(même statut, détails divergents)"
                        ),
                        numero_serie=sn,
                    )
                )
                retained[sn] = group[0]
        else:
            retained[sn] = group[0]

        if sn not in serial_to_posts:
            anomalies.append(
                Anomalie(
                    categorie="SERIE_INCONNUE",
                    description=f"Série Intune absente de l'inventaire : {sn}",
                    numero_serie=sn,
                    id_intune=group[0].id_intune,
                )
            )

    registre: List[PosteRegistre] = []
    for row in inventaire_rows:
        sn = normalize_serial(row["numero_serie"])
        site = row["site"].strip()
        pl = planning_by_site[site]
        os_val = row["systeme_exploitation"].strip()
        if not os_val:
            anomalies.append(
                Anomalie(
                    categorie="OS_NON_RENSEIGNE",
                    description="Système d'exploitation non renseigné",
                    id_poste=row["id_poste"],
                    numero_serie=sn,
                    site=site,
                )
            )

        obs = retained.get(sn)
        if obs is None:
            statut = "ABSENT"
            id_intune = ""
            sync = None
        else:
            statut = obs.statut_gestion
            id_intune = obs.id_intune
            sync = obs.derniere_synchronisation
            if statut == "GERE" and sync is not None:
                delta = (date_reference - sync).days
                if delta > 14:
                    anomalies.append(
                        Anomalie(
                            categorie="SYNC_ANCIENNE",
                            description=(
                                f"Synchronisation de plus de 14 jours "
                                f"({sync.isoformat()}, {delta} jours)"
                            ),
                            id_poste=row["id_poste"],
                            numero_serie=sn,
                            site=site,
                            id_intune=id_intune,
                        )
                    )

        en_retard = pl.date_cible < date_reference and statut != "GERE"
        registre.append(
            PosteRegistre(
                id_poste=row["id_poste"],
                numero_serie=row["numero_serie"].strip(),
                serie_norm=sn,
                site=site,
                systeme_exploitation=os_val,
                vague=pl.vague,
                date_cible=pl.date_cible,
                statut=statut,
                id_intune=id_intune,
                derniere_synchronisation=sync,
                en_retard=en_retard,
            )
        )

    retards = [p for p in registre if p.en_retard]

    ind_global = build_indicateurs(registre, "Global")
    by_site: Dict[str, List[PosteRegistre]] = {}
    by_vague: Dict[str, List[PosteRegistre]] = {}
    for p in registre:
        by_site.setdefault(p.site, []).append(p)
        by_vague.setdefault(p.vague, []).append(p)

    indicateurs_site = [
        build_indicateurs(by_site[s], s) for s in sorted(by_site)
    ]
    indicateurs_vague = [
        build_indicateurs(by_vague[v], v) for v in sorted(by_vague)
    ]

    return ReportingResult(
        date_reference=date_reference,
        registre=registre,
        anomalies=anomalies,
        retards=retards,
        planning=planning_list,
        indicateur_global=ind_global,
        indicateurs_site=indicateurs_site,
        indicateurs_vague=indicateurs_vague,
    )