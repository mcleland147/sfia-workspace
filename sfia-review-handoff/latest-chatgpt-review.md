# Review Pack FULL — Targeted authority verification

Cycle 9 — QA / validation. Profil Standard. Typologie RUN / Support.
Date : 2026-12-11 23:04 CET.
Guidance cognitive. Aucune décision Morris n'est prise ici.

Verdict :

**AUTHORITY PRECONDITIONS VERIFIED — BOUNDED LIVE QUALIFICATION PROPOSAL READY FOR INDEPENDENT REVIEW**

Ce verdict ne dit pas READY FOR REAL. Il ne lance pas la V2.

## 1. Git Truth

| Élément | Valeur |
|---|---|
| Dépôt | mcleland147/sfia-workspace |
| Branche | fix/next-governed-realization |
| Worktree | /Users/morris/Projects/sfia-wt-next-governed-realization |
| HEAD au début de la lecture | acbf44370de6ca270ae3cdeec226cc363fe63c2b |
| Distant après fetch | 043e50c933d8b80108d5b9d00b629ad45cb1692d |
| Alignement | fast-forward uniquement. HEAD local final identique au distant |
| Commits documentaires repris | 3d915720ed6aea9a66f15676908691262fd987f3 (suivi) et 043e50c933d8b80108d5b9d00b629ad45cb1692d (registre) |
| Arbre web | 9aa6b6889f92334d3fc364e810a8f3e067287236, inchangé |
| Base origin/main | c2fd6f0551ae396d07a6e1d108a7b906b1702a43 |
| Candidat RECETTE | 90644d31fba74abcc68dc61e348a5ca6e3edf7b0, même arbre web |
| Handoff d'entrée | 125b37c3474c9843b3db46e5ac8f9078d91c8861 |
| Index | vide |
| Non suivi | .tmp-sfia-review/ |

Aucun reset, stash, rebase, commit projet ou push projet.

## 2. Runtime observé

RECETTE : PID 86429, cwd du worktree supervision-20261211, port 3200, BUILD_ID `1diAzmpupgj5IV6S0gPce`, SHA du worktree `90644d31`. DEV : PID 64071, port 3100. Aucune route d'effet, aucun redémarrage. Lecture SQL en transaction READ ONLY sur `sfia_next_recette_ml4`. Les tests n'ont pas été rejoués : l'exécution du cycle précédent, sur cet arbre web, suffit, et deux des cinq échecs ont déjà été reproduits sur `27948104`.

## 3. Matrice des cinq échecs

Fichier : `web/tests/integration/ml5-cursor-dispatch.pg.test.ts`.
Exécution de référence : le même arbre que le candidat servi. Résultat du fichier : 5 échecs, 23 réussites. Les réussites du même fichier couvrent le refus avant appel quand la décision est révoquée, quand une restriction Cursor est active, quand le claim expire, est libéré ou change de génération, et l'absence de second envoi quand un accusé existe déjà.

Le point d'engagement actuel, `assertEngagementStillAuthorized`, vérifie la décision D6, le pilote, le projet, l'empreinte, la qualification citée, le statut admis, l'intervention ouverte, les obligations de restitution, la cohérence LIVE et le STOP. Il n'exige pas READY. Il ne relit pas l'attachement Git, la révision cognitive, ni la fraîcheur d'un document D4. `commitProviderCall` verrouille la décision, les restrictions, le contrat, le travail cognitif et l'intervention. Il ne verrouille pas la table `documents`.

R24, suivi §4 : pas de retour à la fraîcheur documentaire globale, à READY/C5, ni au double contrôle Git/local. Les droits D6, la décision humaine et l'intégrité restent opposables.

| Test | Oracle | Observé | Cause | Impact | Criticité |
|---|---|---|---|---|---|
| does not call the provider when the contract is no longer ready | 0 appel ; limite AUTHORITY_REFUSED | 1 appel. Reproduit aussi sur 27948104 | Le test passe le contrat en DRAFT. `contractStatusAdmitsExecution` admet DRAFT, NEEDS_REVISION et READY. Ce n'est pas une rupture d'empreinte ni de décision | Aucun contournement. L'oracle est obsolète | Non bloquant |
| does not call the provider when the repository is detached, disconnected, or loses write | 0 appel après détachement, déconnexion ou retrait du droit d'écriture | 1 appel dès la première mutation de la boucle | Le hook s'exécute avant `commitProviderCall`. Le point d'engagement ne relit pas le lien Git. R24 retire ce second contrôle | La fenêtre entre autorisation et envoi ne revalide pas le droit GitHub | Réserve connue, pas un défaut nouveau |
| does not call the provider when the cognitive revision or a D4 dependency changes | 0 appel si la révision cognitive passe à 99, ou si la source D4 consultée n'est plus la dernière | 1 appel | Aucune comparaison de révision cognitive ni de fraîcheur D4 au point d'engagement. R24 l'interdit de la rétablir | L'oracle demande la fraîcheur globale retirée | Non bloquant au sens de R24 |
| refuses when the real document owner publishes a newer revision before engagement | 0 appel, statut REQUIRES_REQUALIFICATION, claim libéré | 1 appel | Une nouvelle révision D4 publiée avant l'envoi n'est pas un motif de refus dans le code actuel | Même famille que la fraîcheur documentaire | Non bloquant au sens de R24 |
| keeps the engagement when the real document owner waits on the same row | `waiting === true`, puis un seul appel | `waiting === false`. Reproduit sur 27948104 | Le test cherche un `SELECT` en attente sur `documents`. Cette prise de verrou n'existe plus dans `commitProviderCall` | Le test mesure un verrou retiré, pas une course qui autorise un mauvais contrat | Non bloquant |

Aucun des cinq n'a montré une décision révoquée, une restriction active, un claim invalide ou un second envoi accepté. Ces contrôles, eux, ont réussi dans le même fichier.

Le refus d'empreinte, de décision et de restriction reste dans `assertCurrentCursorAuthority`. READY n'est pas redevenu un gate.

```2:4:projects/sfia-studio-next/web/src/domains/execution/contract-execution-admission.ts
export function contractStatusAdmitsExecution(status: string): boolean {
  return status === "DRAFT" || status === "NEEDS_REVISION" || status === "READY";
}
```

```429:434:projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
  if (
    input.contract.fingerprint !== input.plan.contractFingerprint ||
    !contractStatusAdmitsExecution(input.contract.status)
  ) {
    throw new StudioError("REQUIRES_REQUALIFICATION", "Le contrat applicable a changé au point d'engagement");
  }
```

Un contrat passé en DRAFT reste donc admissible. L'empreinte, elle, doit encore coïncider.

Traitement proposé, non appliqué : retirer ou réécrire ces cinq oracles pour qu'ils décrivent R24. Ne pas restaurer READY/C5, la fraîcheur D4 globale, ni le second contrôle Git. Ce n'est pas un obstacle au prochain GO REAL.

## 4. Contrat V2

| Élément | Valeur lue |
|---|---|
| Projet | proj_5b3c6334-f42a-44cd-b157-17e50ca04256 |
| Intervention | riv_f592bd8e-e539-4aea-82ac-68b0b88b842d, OPEN |
| Clé | rctr_tcmd_fc78e1e0-5e96-4b68-bdc1-8bf20f5158d5 |
| V1 | tctr_54b20c1b-5498-4a7f-8f38-16933666d6ee, version 1, DRAFT, empreinte a440ec559f86b528222f8bfd46c192169a24b95c6c631976d8dd60f292f45324, créée 2026-12-11 21:17:18Z |
| V2 | tctr_2ba82a8f-4057-498d-a2f7-0c7c38ed76d4, version 2, DRAFT, succède à la V1, même clé |
| Empreinte V2 | e0b3d17c6e3612d0599340d8f392253e3c2c716cda7c9bcf71e83bfc9ae8b0ae |
| Titre V2 | Analyse technique et étude de non-régression du composant d'éligibilité des approbateurs Procura |
| Tour source | tcmd_198deb6f-9ff0-4180-9846-517be71233e2, enregistrement recorded=true, opération revise |
| Tentatives | 0 |
| Décision sur cette empreinte | 0 |
| Corrige / tentative d'origine | aucun |

La V2 n'a pas réutilisé l'identifiant de la V1. Elle est la version 2 de la même clé, et la V1 reste en base. Le titre V1 est encore celui du contrat de réalisation multi-candidats. C'est la réserve 24-R1, non traitée ici. Les compteurs lus : 2 interventions, 4 clés de contrat, 7 lignes de version.

L'instruction V2 fait 6102 caractères. Elle mentionne l'écriture Git et l'absence d'artefact. Le corps n'est pas recopié. Les permissions demandées sont une lecture du dépôt et l'absence de permission d'écriture ou de publication. Aucune permission d'exécution n'est présumée. Ce sont des demandes du contrat, pas des droits déjà accordés.

## 5. Mandat effectif

Arguments admis de Nora, tour V2 : gitNeed=required, gitEffect=read, dépôt mcleland147/chantiers360, base procura/approval-eligibility-multi-candidate, SHA 346346799f5f70df225c037428d5d5e42f315cff, publicationOps absent, excludedPublicationOps égal à create_branch, commit et push, branchChoice=unspecified, continuité revise.

Le JSON persisté reprend exactement ces champs. businessMutation est false. La consolidation n'a pas retiré les exclusions. Nora a omis la liste positive et a structuré les exclusions. La phrase « Opérations prévues non établies » est la projection de cette absence, dans publicationOpsPhrase et dans ContractViewer. Elle n'est pas une permission d'écriture.

gitMandateProjectionLines ajoute, dans le contrat intégral transmis, la ligne des opérations exclues. gitMandateInstructionNote, inséré dans les repères de l'instruction quand la liste positive est absente, dit que cette absence n'interdit ni n'autorise une opération. Cette phrase décrit seulement la liste positive manquante. Elle ne retire pas les trois exclusions structurées. Aucun chemin lu ne transforme une liste absente en create_branch, commit ou push.

Réponse : la V2 peut être autorisée pour une analyse en lecture seule sans que le mandat généré accorde une écriture Git. L'autorisation, si Morris la donne dans Studio, portera cette empreinte. DRAFT est un statut admissible. Il n'existe pas encore de HumanDecision pour cette empreinte. Ce cycle n'en crée pas.

HEAD distant revérifié : procura/approval-eligibility-multi-candidate à 346346799f5f70df225c037428d5d5e42f315cff. La base procura/approval-eligibility-v1 est toujours 448529402dfb239ca0863bd4c68767343924d9b2.

## 6. Permissions et workspace

La racine de workspace RECETTE est définie et le répertoire existe. Son nom de dossier terminal est cursor. Les identifiants d'accès n'ont pas été lus.

L'identité GitHub disponible pour cette inspection a, sur mcleland147/chantiers360, les droits pull, push, admin, maintain et triage. Ce n'est pas le jeton Cursor, qui n'a pas été ouvert. La capacité technique de pousser existe pour cette identité d'inspection. Le mandat de la V2 ne l'autorise pas.

R35/A5 reste le risque résiduel accepté : le cwd n'est pas une sandbox. Le mandat et le workspace ne prouvent pas qu'une modification de fichier est impossible. Ce risque n'est pas élargi par la V2 : l'effet structuré est une consultation, et les trois opérations de publication sont exclues. Il ne dépasse pas le risque déjà accepté.

## 7. Préconditions avant un GO REAL

Satisfait : décision D6, empreinte, restrictions, claim, STOP et unicité restent les contrôles du point d'engagement, et les tests de ces contrôles ont réussi. La V2 est identifiable, la V1 est conservée, aucune tentative ni décision n'existe pour cette empreinte. Le mandat ne contient aucune opération d'écriture prévue et exclut les trois. Le SHA de base est celui de la branche distante actuelle.

Non établi, et hors de ce cycle : CA05, CA06, CA07, CA12 en LIVE. La réception intégrale du texte par le fournisseur. Le confinement OS.

Pas d'obstacle matériel d'autorité au prochain GO. Le GO reste une décision Morris distincte, suivie d'une HumanDecision sur cette V2 exacte. Les cinq oracles ne doivent pas être réparés en rétablissant les contrôles retirés.

Réserves laissées ouvertes : 24-R1 nommage, 24-R3 restitution Nora, 24-R4 qualité du titre, 24-R5 sources, 24-R6 double titre. 24-R2 est précisée : les exclusions sont structurées ; la liste positive est absente par l'appel Nora ; la phrase d'absence n'accorde pas d'écriture.

## 8. Fake / Real

Applicable. Aucun appel Nora ou Cursor. Aucune tentative créée. Preuve d'entrée : S2 déjà livrée, tests déjà exécutés, lignes RECETTE lues. Preuve REAL bornée : cycle suivant, après GO Morris. DETERMINISTIC PROVEN n'est pas READY FOR REAL.

## 9. Verdict

AUTHORITY PRECONDITIONS VERIFIED — BOUNDED LIVE QUALIFICATION PROPOSAL READY FOR INDEPENDENT REVIEW

Suite proposée : revue ChatGPT, puis GO REAL spécifique, HumanDecision dans Studio sur tctr_2ba82a8f version 2 et l'empreinte e0b3d17c6e3612d0599340d8f392253e3c2c716cda7c9bcf71e83bfc9ae8b0ae, ensuite CA05 et CA06, Nora CA12, et CA07 seulement sous un GO d'interruption séparé.
