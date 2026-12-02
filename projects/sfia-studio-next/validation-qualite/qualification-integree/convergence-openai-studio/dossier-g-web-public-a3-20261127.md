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

## Émission bornée 02/12/2026 — STOP

Morris a accepté l'option 2 et les limites armées : campagne `g-web-public-20261202-proof`, 12 tentatives HTTP, 3 recherches hébergées, `max_tool_calls=1` par réponse du worker, 4 ouvertures directes, 500 000 tokens d'entrée, 60 000 tokens de sortie, 100 000 / 10 000 par requête, 48 comptages. `SFIA_WEB_SEARCH_ISOLATION_PROVEN` n'a pas été forcé. Cursor et GitHub sont restés SCRIPTED. Le projet utilisé est « Prototype situations fictives ».

La première demande Node.js LTS a demandé l'acte dédié, parce que la formulation de Nora ne reprenait pas exactement la requête du catalogue. Le correctif suivant utilise le seul sujet de catalogue déjà enregistré. La reprise a exécuté une recherche hébergée mesurée (`num_requests` = 1, pas ASSUMED_1) et deux ouvertures directes, marquées PARTIAL : `https://nodejs.org/en/download/current/` et `https://nodejs.org/en/about/previous-releases`. Quatre autres mentions sont restées DISCOVERED.

La campagne s'est ensuite suspendue : `CAMPAIGN_OUTPUT_TOKENS_EXHAUSTED`. La réservation de sortie a atteint 60 000, soit 10 000 par tentative sur 6 tentatives HTTP. La sortie mesurée était 772 tokens. La restitution finale est restée incomplète. Le scénario hors catalogue n'a pas été lancé. Les plafonds n'ont pas été relevés. La campagne est fermée. Le DEV repart avec la recherche WEB éteinte.

## Sélection catalogue et seconde émission — STOP

Morris a autorisé une nouvelle campagne, `g-web-public-20261202-final-proof`, avec la réservation de sortie portée à 120 000 tokens. Les autres plafonds restent ceux de l'option 2 : 12 tentatives HTTP, 3 recherches hébergées, 4 ouvertures, 500 000 tokens d'entrée, 100 000 / 10 000 par requête, 48 comptages, `max_tool_calls=1` sur la réponse du worker qui porte l'outil. Cette borne n'est pas un plafond facturé. Aucune horloge de campagne n'existe dans le moteur : l'essai a été surveillé pour ne pas dépasser dix minutes, et l'arrêt local n'annule pas une émission déjà engagée.

Le repli qui remplaçait toute proposition par l'unique sujet du catalogue est retiré. Nora doit passer `publicTopicRef`. Une formulation différente est proposée au Pilote et ne sort pas du réseau.

Sur le même projet fictif, la demande Node.js LTS a déclenché deux recherches hébergées mesurées (`num_requests` = 2) et trois ouvertures directes. L'activité a montré des lectures PARTIAL de `https://nodejs.org/en/download/current/`, `https://nodejs.org/en/about/previous-releases` et `https://nodejs.org/en/blog/release/v26.14.0`, plus des découvertes nodejs.org sans URL distincte. La réponse finale est restée UNKNOWN, sans version ni date de maintenance. La campagne s'est suspendue sur `CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED` : 12 tentatives HTTP réservées et commises, entrée mesurée 174 259, sortie mesurée 1 542, réservation de sortie 120 000. Le hors catalogue n'a pas été lancé. Les plafonds n'ont pas été relevés. Le DEV repart avec la recherche WEB éteinte.

## Convergence cognitive — correction, sans nouvelle émission

Les douze tentatives HTTP de la seconde campagne ne sont pas douze générations Nora. Le journal serveur montre trois segments : une qualification `analyse`, puis une investigation `gpt-6.1-terra` / effort medium arrêtée par `max_turns` après 12 appels d'outils, puis une génération refusée par l'enveloppe (`ProviderEmissionRefusedError`, 0 outil). Le détail de chaque tentative HTTP (famille, tokens) n'est pas conservé hors des compteurs agrégés. L'écart 137 712 / 174 259 mélange deux instants du compteur d'entrée ; le code relève la réservation au niveau mesuré lors du commit, et 174 259 reste sous le plafond de 500 000.

La réponse « aucun acquis de lecture » vient du segment refusé, dont le journal local était vide, alors que le segment précédent avait des lectures. La correction conserve l'extrait borné dans la note de source, refuse une nouvelle recherche quand moins de quatre tentatives HTTP restent, limite le worker de campagne à deux tours, et restitue les lectures déjà journalisées si l'émission suivante est refusée.

## Convergence — émission nominale aboutie

Morris a confirmé la campagne `g-web-public-20261202-convergence` avec les mêmes plafonds : 12 tentatives HTTP, 3 recherches hébergées, 4 ouvertures, 500 000 / 120 000 tokens, 100 000 / 10 000 par requête, 48 comptages, `max_tool_calls=1` sur le worker. Isolation non forcée. Cursor et GitHub SCRIPTED. Projet fictif inchangé. Les sept messages antérieurs restent dans le fil et ne sont pas la preuve.

Le tour `op_8ae0bdc5-a2f4-4687-8bff-e70d72fecee8` a fait une qualification `analyse`, puis une investigation `gpt-6.1-terra` / effort medium. Statut final COMPLETE, 9 appels d'outils. Compteurs : HTTP 10/12, hosted mesuré 1, ouvertures 3, entrée 142 768, sortie mesurée 1 722, sortie réservée 100 000, non suspendue. La réponse indique Node.js 26.14.0 LTS, branche 26 Lithium, maintenance jusqu'à fin avril 2029. Les liens cliquables sont la page de téléchargement et l'annonce 26.13.0. La page de téléchargement affiche v26.14.0 LTS. L'annonce contient « through to the end of April 2029 ». Le journal conserve un extrait de ces deux lectures. Le hors catalogue n'est pas lancé : deux tentatives HTTP restent, ce qui ne couvre pas un second parcours. L'enveloppe est ensuite retirée. Morris confirme que la recherche publique reste active en DEV normal, sans cette enveloppe. G-WEB-MIXED reste fermé. Les deux STOP ci-dessus ne sont pas effacés.

## Arbitrage du 02/12 — catalogue retiré

Morris rejette le catalogue, les autorisations systématiques et les quotas de campagne comme fonctionnement produit. Nora formule elle-même la requête publique. Le serveur n'envoie que cette requête au worker isolé, et la refuse si elle contient un secret, un identifiant ou un marqueur privé. Aucune HumanDecision n'est créée pour une recherche publique ordinaire. Les campagnes de ce dossier restent des preuves historiques. Elles ne définissent plus la règle.

## Scénario LIVE public borné (préparé, NOT RUN)

1. Corpus : pages de référence publiques (ex. MDN / docs OpenAI publiques).
2. Limites : max_tool_calls=1 ; maxHttpAttempts≤3 ; tokens bornés.
3. Oracle restitution : citations attendues / absence de contenu privé.
4. STOP : ERROR, dépassement mesure, MIXED, fuite hors allowlist.
5. Preuve : frontier PARTIAL/MEASURED + ledger usage ; pas de second ledger.

## Rollback

WEB OFF. Jamais ASSUMED_1 comme garantie billable.
