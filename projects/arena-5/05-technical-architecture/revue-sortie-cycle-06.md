# Cycle 06 — Revue de sortie validée avec réserves

[Architecture technique](README.md) · **V1.0 VALIDÉE AVEC RÉSERVES** · 30 décembre 2026 (Europe/Paris) · Cycle 06 architecture technique · Profil Critical (décisions de persistance, Auth et droits structurantes), revue documentaire de l'exercice local AP-01.

## 1. Décision d'entrée et périmètre

Aibō a validé G01–G11 par « oui » (grille V1.0, [commit de validation](https://github.com/mcleland147/sfia-workspace/commit/646b5f6761196d1be0d340058d9673df95b64c9e)). Validation des orientations uniquement. AP-01 : exercice fictif, développement et tests locaux, aucun hébergement, coût de service, compte, transaction, SMTP ou production réels. GitHub source de vérité documentaire. No code, no install, no prompt Cursor dans cette revue. Réserves Karim fictif et cycles concernés conservées.

## 2. Contrôle du cycle 06 (routage §6.4)

| Attendu | État documentaire / preuve | Réserve / prochaine gate |
|---|---|---|
| Composants et responsabilités | [Vue applicative](README.md), monolithe modulaire G01, Next.js/TS, React/Tailwind, Supabase Auth/PostgreSQL locaux | Pas de microservices ni des modules déjà réalisés |
| Flux et périmètre premier parcours | [PL-01 V0.8](domaines/planning-reservations/ecrans/planning.md) : connexion, date, service serveur, lecture DB/grille, droits, erreur, rafraîchissement | Contrat proposé à revue, pas d'API ni données runtime |
| Modèle et intégrité | [D2 V1.0](modele-donnees.md), [dictionnaire V1.0](domaines/planning-reservations/donnees-planning.md), [ADR-003 V0.1](adr/adr-003-persistance-locale.md) | Schéma DDL/contraintes précises et privilèges à relire dans contrat delivery, seed isolé avant exécution ; pas de preuve concurrence |
| Décisions techniques | [ADR-001 V1.0](adr/adr-001-socle-technique.md), [ADR-002 V1.0](adr/adr-002-authentification-habilitations.md), [grille V1.0](arbitrages-cycle-06.md) avec G01–G11 et AP-01, registre AT à jour | G05 complète les dispositions Auth proposées ; anciens scénarios production écartés. ADR-003 formalise décision G03/G04, aucun DDL |
| Dépendances/prérequis | Next.js local, Node.js, Supabase CLI et moteur compatible à vérifier, SQL serveur et Auth SDK, fictifs, repo/branche technique à autoriser distinctement | Aucun état machine ni accès local vérifié ; mandat technique distinct, réglage accès et seed, aucune installation implicite |
| Contraintes, risques et scénarios | Unicité terrain/heure, XOR, contrôle rôle/actif, rejet par défaut, lecture cohérente, erreurs et navigation, scénarios PL-01-CA1–7 | Preuves runtime non obtenues ; contrôles concurrence/rollback et historique avant écritures |
| UX source et coverage | UX-01 V1.3, Figma clair/sombre et navigation, PL-01 référence | Contrat ciblé connexion/récupération, téléphone, erreur/chargement, actions hors lot à préparer et valider avant code UI ; cycle 04 suspendu non clos |
| Environnement et recette | AP-01 + G09/G10/G11 : fictif local, reproductible, tests locaux et comparaison Figma | Pas de DAT production, ni pipeline de déploiement. Prérequis et tests à confirmer, aucun résultat de recette |

## 3. Périmètre du premier incrément INC-01

**Résultat vertical observable :** un membre du personnel fictif (gérant ou collaborateur) se connecte en C1, consulte la date courante du centre, visualise les trois terrains Pastore/Beckham/Bodmer et leurs heures Libre/Réservé/Bloqué d'après les données fictives, navigue par date, peut voir clair/sombre, puis se déconnecte. Consultation en lecture seule, authentification effective locale. Récupération de mot de passe testable avec Mailpit, pas d'e-mail externe. Pas de réservation réelle, ni d'encaissement, de blocage/déblocage, déplacement, annulation, historique global ou paramétrage opérant, ni d'espace autonome. Pas de comportement fictif présenté comme fonction réelle. Réception et modifications de données fictives uniquement dans cadre seed/recette autorisé. Les actions hors lot sont non opérantes clairement ; aucun écran nouveau sans contrat UX ciblé.

Frontières du parcours :

```mermaid
flowchart TD
    U["Personnel fictif · navigateur"] --> N["Next.js local · UI + service serveur"]
    N --> A["Supabase Auth local"]
    N --> P["PostgreSQL local · pg · accès minimal"]
    N --> R["Planning : grille calculée"]
    A --> M["Mailpit local · récupération test"]
```

Hébergement externe exclu. La méthode SFIA, les documents et décisions restent sur GitHub, le futur travail code local doit être autorisé à part et trace d'exécution qualifiée. Pas de code sur branche `docs/arena-5`.

## 4. Réserves et gates

| Réserve / travail | Est-ce bloquant pour clore l'orientation d'architecture ? | Est-ce bloquant pour exécuter le lot concerné ? |
|---|---|---|
| UX : connexion/récupération, mobile, chargement/erreurs et états hors lot | Non, contrat à compléter ciblé | Oui, avant implementation UI correspondante ; cycle 04 repris pour ces points, sans reprendre tout le cycle |
| Cycle 05 : backlog, stories, critères et découpage de delivery INC-01 | Non, conséquence du cadrage | Oui, avant GO delivery |
| Prérequis Node/Supabase CLI/conteneurs locaux, espace technique autorisé, versions, secrets et rôles DB, preuve d'isolation | Non, orientation locale validée | Oui avant setup/code non autorisés ; cycle 07 si pertinent, contrat Cursor et autorisation distincte |
| DDL/seed et contraintes détaillées de l'ADR/dictionnaire, preuves QA/Auth/RLS et Figma/runtime | Non, détails physiques et preuves de réalisation distinctes | Oui avant action dépendante et avant recette/READY ; ne pas valider une capacité non testée |
| R2/R5, politique trop-perçu, UX-02 confirmation/conflits/origine et autres parcours | Non pour INC-01 lecture fictive | Oui pour la conception/réalisation des lots qui en dépendent ; Karim fictif ou Aibō selon nature |
| Production, services externes, DAT, contrat support, SLA | Non — AP-01 hors périmètre | Non, aucun déploiement autorisé ; réouverture seulement sur décision de périmètre |

L'ordre recommandé après accord de sortie : **cycle 05 backlog INC-01** à partir du contrat PL-01, compléments UX ciblés nécessaires à la réalisation de chaque écran avant codage (les critères concernés devront être confirmés), préparation de l'environnement local / cycle 07 si nécessaire ; puis contrat d'exécution borné et GO cycle 08. Cycle 09 QA preuves et revue humaine, puis prochain incrément. Aucun saut vers Cursor maintenant. 

## 5. Bilan pédagogique du rôle architecture / pilotage

- Acquis observés : rattachement de la technique à un besoin simple, challenge du modèle et du périmètre, refus de sur-architecture et surcoût, clarification du cadre local AP-01, arbitrages groupés et validation explicite. Preuves : DUX-01, AT-02, AT-06/07, C1, G01–G11, AP-01. Ce sont des preuves de posture et de décision dans un exercice, pas une preuve de compétence d'implémentation ni de niveau SFIA.
- À travailler : traduire des décisions validées en contrat testable et incrément concret, vérifier les preuves produites et contrôler les droits, données/UX et périmètre d'exécution de l'IA. Prochain exercice : construire backlog minimal du premier parcours et ses critères, distinguer résultat attendu et preuve réelle.

## 6. Verdict et décision attendue

**Verdict cycle 06 validé : TECHNICAL ARCHITECTURE — COMPLETE WITH RESERVES (architecture de travail INC-01 et trajectoire globale, documentaire uniquement).** Les attendus composants, flux, dépendances, prérequis, contraintes, risques, scénarios et décisions sont couverts au niveau de conception proportionné. Les réserves sont localisées et ne nécessitent pas d'inventer une architecture de production. Après reprise du dossier courant sur GitHub, aucun arbitrage supplémentaire bloquant n'a été identifié au niveau de conception. L'accord conditionnel antérieur d'Aibō (« S'il n'y a pas de points supplémentaires à voir sur l'archi technique, je valide ») est applicable, avec sa demande de reprise et de passage à la prochaine étape. **Cycle 06 clôturé avec les réserves de la section 4 ; cycle 05 INC-01 est le cycle suivant.** Pas de DELIVERY READY, DESIGN READY global, production, test passé ni autorisation de code. Une modification structurant les besoins ou le modèle impose une nouvelle qualification du cycle/ADR selon impact. 

Qualification SFIA : cycle 06 Critical, revue documentaire ; blocs architecture, données, Auth/sécurité, QA/NFR, UX, environnement et gates ; pas d'exécution. Périmètre index/journal/dossier architecture dans `projects/arena-5/` sur `docs/arena-5`, main, méthode et autres projets protégés. Stop divergence HEAD, élargissement non arbitré, nouvelles données réelles ou risque structurant non qualifié. Revue exercice via contenus/diff GitHub. Gates Morris restent applicables aux actes structurants sur dépôt partagé ; pas de modification Studio/méthode. Aucun mandat Cursor. Sources : HEAD `646b5f6761196d1be0d340058d9673df95b64c9e`, main `c3f8895804ab0df784f16fe27775430e6e675355`, template canonique §4.1/4.2, guide de routage §6.4, Architecture Standards, Engineering Principles, Repository Blueprint, Decision Engine, Rules and Guardrails, Delivery Pipeline, standard ADR candidat ; conception, AF, UX et décisions GitHub de l'exercice.

V0.1 : premier jet de revue de sortie, soumis à Aibō, préservé dans [le commit de référence](https://github.com/mcleland147/sfia-workspace/commit/b01d4a5d91cfc4d607202b910ecc9aa7920f2e1e).

V1.0 : clôture documentaire avec réserves le 30 décembre 2026 (Europe/Paris), fondée sur le dossier GitHub relu à `b01d4a5d91cfc4d607202b910ecc9aa7920f2e1e` et la décision conditionnelle rappelée ci-dessus ; architecture de travail validée, ADR-003 et PL-01 conservés comme contrats proposés à confirmer avant réalisation. Aucun nouvel arbitrage G01–G11, aucun code. Voir journal et index projet.
