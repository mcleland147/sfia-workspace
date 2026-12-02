# Dossier d’arbitrage — G-WEB-PUBLIC / A3 (Intervention 1)

| Champ | Valeur |
|---|---|
| Gate | **G-WEB-PUBLIC / A3 — MORRIS DECISION REQUIRED** |
| Statut | WEB OFF · MIXED CLOSED · aucune campagne LIVE |
| Date | 2026-11-27 |
| Remplace | synthèse 2026-11-26 (conservée historiquement) |

## Distinctions démontrées (déterministe + campagne substituée)

| Dimension | Sémantique | Preuve |
|---|---|---|
| `max_tool_calls` | Borne a priori des appels built-in | Injection frontier + tests |
| `tool_usage.web_search.num_requests` | Mesure a posteriori facturable si présente | Parse + reconcile |
| Absent `tool_usage` | **UNKNOWN** (jamais ASSUMED_1) | Tests |
| UNKNOWN puis MEASURED | Agrégat campagne **PARTIAL** | Tests + campagne ML1 intégrée |
| Stream SSE | UNKNOWN borné — pas de buffer illimité | Code frontier |
| Pression d’enveloppe | Consomme `max_tool_calls` même si billable UNKNOWN | Tests envelope |

**`max_tool_calls` n’est pas une garantie du nombre maximal de recherches facturables** sans preuve `num_requests`.

---

## Option 1 — Enveloppe stricte démontrable avant émission

| | |
|---|---|
| Contrôlé | Admission D6/B1 ; MIXED CLOSED ; max_tool_calls sur le wire ; slots HTTP ; tokens réservés |
| Mesuré | Uniquement si le fournisseur expose `num_requests` **avant** ou **au** point d’émission (non démontré aujourd’hui pour hosted) |
| Risque restant | Hosted web_search destinations hors egress B1 ; facturation peut diverger de max_tool_calls |
| Dépassement | Refus d’émission si enveloppe locale saturée ; suspension campagne |
| Rollback | WEB OFF |
| Faisabilité | **Partielle** — borne stricte facturable **non** démontrable a priori sur hosted |
| Recommandation | Ne pas présenter comme garantie facturable |

## Option 2 — Enveloppe sur dimensions contrôlables + mesure a posteriori (recommandée)

| | |
|---|---|
| Contrôlé | `max_tool_calls`, tokens, slots HTTP, admission, corpus public non sensible |
| Mesuré | `num_requests` a posteriori lorsque fourni ; sinon UNKNOWN/PARTIAL |
| Risque restant | Écart possible borne vs facturable ; destinations hosted ≠ B1 |
| Dépassement | Suspendre si mesure > enveloppe ; jamais ASSUMED_1 |
| Rollback | WEB OFF |
| Recommandation | **Retenir Option 2** avec acceptation explicite du risque résiduel |

---

## Complément 2026-12-02 — parcours produit, sans émission

Morris a reçu la dictée avec des réserves de confort et de fidélité non bloquantes. Le DEV normal reste `SFIA_WEB_SEARCH_ENABLED=0` et `SFIA_WEB_SEARCH_LIVE=0`. Les outils ne sont donc pas exposés, et aucune recherche n'est exécutée.

Le catalogue de dix requêtes enregistre un sujet connu lorsque ses jetons sont dans le message. Un sujet absent est proposé par Nora, sans sortie réseau. Le message dédié `Autoriser la recherche publique exacte : « … »` est maintenant inspecté puis enregistré comme HumanDecision, avec l'empreinte de cette inspection. Une phrase de recherche ordinaire ne crée pas cette décision. Le catalogue n'est pas devenu une autorisation libre.

Enveloppe proposée pour un GO ultérieur, non armée :
- corpus public seulement, dans le Travail réel ;
- `max_tool_calls=1` par réponse du worker lorsque la campagne WEB est attachée ;
- cette borne n'est pas un plafond du nombre de recherches facturées ;
- un plafond de 3 tentatives HTTP pour tout le processus n'est pas compatible avec un tour Nora plus le worker ;
- la campagne existante peut limiter les recherches hébergées et les ouvertures directes sans devenir le mode permanent du DEV ;
- aucun effet métier, aucun retry hors enveloppe, rollback par WEB OFF.

Risque résiduel à accepter avant toute émission : les destinations hébergées et le décompte facturable peuvent s'écarter de `max_tool_calls`. G-WEB-MIXED reste fermé.

## Scénario LIVE public borné (préparé, NOT RUN)

1. Corpus : pages de référence publiques (ex. MDN / docs OpenAI publiques).
2. Limites : max_tool_calls=1 ; maxHttpAttempts≤3 ; tokens bornés.
3. Oracle restitution : citations attendues / absence de contenu privé.
4. STOP : ERROR, dépassement mesure, MIXED, fuite hors allowlist.
5. Preuve : frontier PARTIAL/MEASURED + ledger usage ; pas de second ledger.

## Rollback

WEB OFF. Jamais ASSUMED_1 comme garantie billable.
