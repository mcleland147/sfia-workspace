# C5 — Continuité d'autorisation et reprise LIVE/REAL

Date : 2026-11-30 17:46 CET
Cycle : 8 — Delivery projet, continuation C5
Profil : Critical
Typologie : INC
SEF : D3
Environnement : DEV
Review Pack : FULL
Review Handoff : required / publish-in-cycle

## 1. GO Morris

Morris autorise le correctif ciblé après :

C5 — REAL QUALIFICATION BLOCKED — UX AUTHORIZATION CONTINUITY GAP CONFIRMED.

Le GO REAL précédent reste applicable à la même tentative. Le périmètre des credentials GitHub n'est pas rouvert.

GITHUB CREDENTIAL SCOPE RISK ACCEPTED BY MORRIS — BOUNDED C5 QUALIFICATION.

## 2. Git Truth

Dépôt : mcleland147/sfia-workspace
Worktree : /Users/morris/Projects/sfia-wt-next-ml5-20261123
Branche : sfia/next-ml5-integrated-delivery-20261123
HEAD initial : e7fb0c3c2d9bc56a91f29fc7d8fc9feeca3a897f
Tree initial : 617677770aacdb610a05dd1cb1b4867bf3799c11
HEAD final : 77c2841c2a0e4755cdbdd413a2d8818aa7b18938
Tree final : 9074f3e6018c44c8f4a716ac871e935a4c3c31d9
origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
Branche documentaire : e5dbdca36f89b42e51c13647076af041dd817df2
Handoff précédent : c60604c248c35f4a9a02faf8a9074006ae62d493
Blob précédent : 9f0eadec61ef504bed81e3bdb736ab82d178266d

Push fast-forward vérifié : origin/sfia/next-ml5-integrated-delivery-20261123 = 77c2841c2a0e4755cdbdd413a2d8818aa7b18938.
Aucune PR. Aucun merge. Aucun push de main. CI NOT RUN — BY MANDATE.
Les répertoires temporaires historiques restent non suivis.

## 3. Sources lues

Routing 3315bbae, template f4fdb488, guardrails 675de2df, operating model 673545f9.
Politique ENV 14b61f0d. Versioning 8bc93e0f.
Conception e5dbdca3, blob c40619ea, §5.11 et §5.15, exigences A2.1 à A2.4, A2.7 à A2.9, A2.11 et A2.12.
Suivi blob 7bf9389b, §7.8.
Review Handoff c60604c2 relu intégralement.
Propriétaires : CursorRealizationSurface.tsx, ContractViewer.tsx, page.tsx du projet, cursor-attempt-service.ts, route authorize.

## 4. Cause et correctif

Une tentative PREPARED rendait le contrat non exécutable et le seul bouton restant appelait /prepare. Le service refusait légitimement cette seconde préparation. Le Oui existant, déjà capable d'autoriser une tentative PREPARED puis de la dispatcher, n'était plus atteignable.

Le correctif est générique. `resumablePreparedAttempt` retient une seule tentative PREPARED du contrat, de la version et de l'empreinte affichés, sans décision et sans effet engagé. Travail et Exécution ouvrent alors le dialogue Oui/Non existant sur cet attemptId, sans /prepare. Une correspondance ambiguë n'est pas choisie. Fermer le dialogue ne libère que la préparation ouverte dans la consultation en cours. /release reste actif pour cet abandon. Le message de résultat utilise le mode réel de la tentative. La note de transmission ne présente plus une capacité absente et n'annonce pas une prise en charge avant observation.

Aucun nouveau moteur, aucune migration, aucune dépendance. Schéma 031 et SDK 1.4.2 inchangés.

## 5. Tentative réelle préservée

Projet proj_31db2993-dbff-47fb-9f8e-0dc02ac64035.
Contrat tctr_a2196875-7488-49d6-afb3-479224197300, version 1, READY.
Empreinte ec8eb2dc5ad7966dfae66dce4537d482d80289028b879ccd576a70309d389ec0.
Tentative efx_33074063-69f2-4a12-bbbe-f31074948a46, PREPARED, une seule, decision_id vide.
Dépôt mcleland147/chantiers360, main 8c398c494dd918272aab5b2653777c6c21d2e76e.
Aucune HumanDecision. Aucun Agent.create. Aucun Agent.send.

## 6. Validations avant réarmement

38 tests ciblés réussis : présentation, gate C5 unitaire et PostgreSQL, claim, continuité de contrat, requalification d'autorité. Les tests du Oui utilisent les bases et substitutions isolées. Le Oui de la tentative réelle n'a pas été exercé.
TypeScript : 16 diagnostics, tous historiques, aucun dans les fichiers de ce cycle.
ESLint des fichiers touchés : 0 erreur.
Build Next réussi. git diff --check propre.

## 7. Runtime réarmé

DEV : http://127.0.0.1:3100
PID node : 11110
Build : tkoHIOS5mCuJWq9L5AwTu
Source : 77c2841c2a0e4755cdbdd413a2d8818aa7b18938
Journal : SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=DEV
Nora SCRIPTED. Gate et SDK armés pour la tentative ci-dessus. CURSOR_API_KEY absente. SFIA_CURSOR_LIVE_WAIT absent. SFIA_CURSOR_FAULT_AFTER_SEND absent.
RECETTE inchangée : PID 68594, port 3200, build jPuqiNPLoh9eKUdBF_ttz.

Parcours navigateur sur Exécution : le bouton Reprendre la décision ouvre le dialogue existant « Lancer cette réalisation ? », avec Non et Oui. Fermeture par Échap : « La consultation est fermée. Aucune décision n'a été enregistrée. » La tentative reste PREPARED. Le bouton reste disponible ensuite.

Travail affiche la conversation du projet, sans référence de contrat cliquable pour cette préparation de service. Le même composant et le même résolveur servent cette entrée. Le dialogue y est codé, mais il n'a pas été ouvert dans le navigateur faute de référence visible.

## 8. Décision encore absente

Le Oui n'a pas été cliqué et n'a pas été fabriqué. Aucune transmission, aucun run, aucune publication et aucune restitution n'ont eu lieu. Le GO REAL reste ouvert pour cette tentative inchangée.

## 9. Réserves

Idempotence après accusé perdu, annulation réelle, reprise après crash, confinement général et qualification globale ML5 ne sont pas démontrés. Le périmètre des credentials reste la réserve acceptée.

## 10. Review Handoff

required / publish-in-cycle / push L3 borné.
Commit distant avant : c60604c248c35f4a9a02faf8a9074006ae62d493.
Le commit et le blob de cette publication sont vérifiés après le push.

## 11. Diff complet depuis e7fb0c3c

```
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index cf0adc16..5b606a1d 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1672,3 +1672,7 @@ Le refus temporaire est remplacé par `evaluateRealQualificationGate`. Le chemin
 ## 18.14.18. Supervision, STOP différé et tentative unique

 Le superviseur existant démarre après un ACK non terminal. Le STOP relu à l'identification du run peut demander `Run.cancel` sans déclarer l'arrêt confirmé. La collecte reste ouverte après cette demande. Le gate compare l'identité déclarée à l'e-mail du magasin SDK et gèle une seule tentative pour le contrat nommé. Le workspace préparé est `/private/tmp/sfia-c5-chantiers360-qualification`, remote `mcleland147/chantiers360`, HEAD `8c398c49`, branche locale `qualification/c5-holding`, sans push. Vider `credential.helper` dans ce clone ne retire ni `gh` ni les clés SSH du processus. Le compte `mcleland147` reste hors confinement.
+
+## 18.14.19. Reprise de la décision préparée
+
+`resumablePreparedAttempt` ne retient qu'une tentative PREPARED du contrat, de la version et de l'empreinte affichés, sans décision ni effet engagé. Le dialogue existant appelle `/authorize`. `/prepare` n'est pas rappelé. `/release` ne s'applique qu'à une préparation ouverte dans la consultation courante. Les refus `PREPARATORY` et `QUALIFICATION_ATTEMPT_ALREADY_BOUND` restent en place.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 454be81a..42cfc652 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -829,3 +829,9 @@ Le Pilote voit l'inaccessibilité actuelle sans perte de l'historique. Un docume
 Morris a désigné `mcleland147/chantiers360` comme bac à sable. Le premier effet réel exigera un contrat neuf, le Oui du Pilote, ce dépôt, un workspace dédié et une identité Cursor dont les droits auront été observés. Le GO de qualification ne remplace pas le Oui. Aucune mission n'est exécutée dans ce constat.

 Le 30 novembre 2026, Morris accepte le caractère sacrifiable du contenu de ce dépôt. L'absence de protection de branche n'est plus un STOP à elle seule. Le premier effet reste soumis à un GO distinct. L'identité GitHub utilisée pour publier doit être bornée à ce dépôt. Le compte machine observé ne l'est pas.
+
+## 19.16. Reprise d'une décision déjà préparée
+
+**Constat de construction du 30 novembre 2026, sur la branche produit.**
+
+Un contrat prêt sans tentative se prépare, puis s'autorise. Un contrat prêt qui a déjà une tentative préparée, sans décision et sans effet engagé, propose de reprendre cette décision. Le Pilote retrouve la même tentative après actualisation, navigation ou reconnexion. Fermer la consultation n'enregistre pas de décision et ne retire pas cette tentative. Un refus explicite n'envoie rien. Une autorisation utilise la tentative persistée et ne crée pas une seconde réalisation.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index 8af3c34a..aec1d977 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -197,3 +197,7 @@ P01 à P05 sont prouvés en SCRIPTED. CA-04, CA-05, CA-06, CA-09 et CA-10 resten
 ## 13. Fait du gate C5 du 30 novembre 2026

 Le bac à sable désigné est `mcleland147/chantiers360`. Le chemin réel est raccordé et reste fermé. CA-04, CA-05, CA-06, CA-09 et CA-10 ne deviennent pas REAL PROVEN. Morris accepte ensuite que l'absence de protection de branche ne bloque pas à elle seule. Le blocage qui demeure est le périmètre GitHub du compte machine `mcleland147`, non borné à ce dépôt. La conformité ML5 n'est pas déclarée.
+
+## 14. Fait de continuité d'autorisation du 30 novembre 2026
+
+Une tentative déjà préparée peut recevoir le Oui ou le Non du Pilote sans seconde préparation. Fermer la consultation ne crée pas de décision et ne retire pas cette tentative. Ce fait ne qualifie pas l'effet réel. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 824ff429..2c36bf34 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-11-30-ML5-C5-AUTHORIZATION-CONTINUITY
+
+- **date_local**: 2026-11-30 (Europe/Paris)
+- **lane**: DEV only — continuité d'autorisation, puis reprise du runtime de qualification
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `e7fb0c3c2d9bc56a91f29fc7d8fc9feeca3a897f`
+- **commit**: `fix(next): resume a prepared realization decision` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
+- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. RECETTE inchangée.
+- **scope**: une tentative PREPARED redevient décidable depuis Travail et Exécution, sans seconde préparation. La fermeture du dialogue ne libère pas cette tentative.
+- **reserves**: le Oui réel reste celui du Pilote. Idempotence d'ACK perdu, annulation réelle, reprise après crash et confinement général ne sont pas requalifiés.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-11-30-ML5-C5-INTEGRATED-GATE

 - **date_local**: 2026-11-30 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index ed4efd52..24bb64a0 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -267,3 +267,7 @@ Le STOP ferme un nouvel envoi. Il ne ferme pas l'observation, l'annulation du ru

 Le gate exige en plus le contrat nommé par `SFIA_C5_QUALIFICATION_CONTRACT_ID` et l'identité lue dans le magasin SDK, pas une chaîne non vide. La préparation gèle `attemptId`. Une autre tentative du même projet qui porterait déjà un gate est refusée. Le Oui du Pilote reste distinct.

+## Continuité d'autorisation — 30 novembre 2026
+
+Une tentative PREPARED sans décision et sans effet déjà engagé se reprend depuis les tentatives persistées. Travail et Exécution ouvrent le dialogue Oui/Non existant sur cet `attemptId`, sans appeler `/prepare`. Une correspondance ambiguë, une autre version ou une empreinte différente ne sont pas choisies. Fermer le dialogue ne libère que la préparation ouverte dans la consultation en cours. Le refus de seconde préparation et le dispatch unique après Oui restent ceux du service.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 0b458e05..0b8b3389 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -732,3 +732,11 @@ Morris accepte que l'absence de protection des branches de Chantiers360 ne soit
 | R04 provenance | SCRIPTED PROVEN | observations `SUBSTITUTE`, rapport non étiqueté `LIVE_SDK` | Aucune fixture REAL |
 | R05 tentative unique | SCRIPTED PROVEN | autre projet refusé, seconde préparation refusée | Le gate reste fermé sur le runtime |
 | Publication GitHub | BLOCKING GAP | compte machine `mcleland147` non borné au bac à sable | Aucun effet réel |
+
+## 20. Continuité d'autorisation — 30 novembre 2026
+
+| Point | Statut | Preuve | Limite |
+|---|---|---|---|
+| Reprise PREPARED | DETERMINISTIC PROVEN | une tentative unique, même identité après rechargement, ambiguïté refusée | Le Oui réel reste un acte du Pilote |
+| Fermeture sans décision | DETERMINISTIC PROVEN | la reprise ne libère pas la tentative | `/release` reste actif pour une préparation fraîche |
+| Message de transmission | DETERMINISTIC PROVEN | le mode LIVE n'est plus annoncé comme une qualification scriptée | La prise en charge n'est pas déclarée avant observation |
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 9bd89334..e2624dda 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -11,8 +11,13 @@ import { ContractViewer, type ContractViewerModel } from "@/components/figma/Con
 import { D6ConfirmLaunch } from "@/components/figma/D6ConfirmLaunch";
 import {
   authorizationOutcome,
+  consultationDismissReleases,
   contractLaunchBlocked,
+  contractTransmissionNote,
+  existingAttemptBlocksNewPreparation,
   pilotRealizationMessage,
+  resumablePreparedAttempt,
+  type DecisionAttempt,
 } from "@/components/figma/realization-presentation";
 import {
   mergeDraftWithDossierAttachment,
@@ -356,7 +361,26 @@ export default function ProjectPage() {
     Array<{ id: string; contractKey: string; version: number; title: string; status: string }>
   >([]);
   const [travailD6AttemptId, setTravailD6AttemptId] = useState<string | null>(null);
+  const [travailD6Origin, setTravailD6Origin] = useState<"fresh" | "resume" | null>(null);
+  const [travailD6Mode, setTravailD6Mode] = useState<string | null>(null);
   const [travailD6Busy, setTravailD6Busy] = useState(false);
+  const [contractAttempts, setContractAttempts] = useState<DecisionAttempt[]>([]);
+  useEffect(() => {
+    if (!contractViewer) {
+      setContractAttempts([]);
+      return;
+    }
+    let cancelled = false;
+    void (async () => {
+      const res = await fetch(`/api/projects/${params.projectId}/realization/attempts`);
+      if (!res.ok || cancelled) return;
+      const body = (await res.json()) as { attempts?: DecisionAttempt[] };
+      if (!cancelled) setContractAttempts(body.attempts ?? []);
+    })();
+    return () => {
+      cancelled = true;
+    };
+  }, [contractViewer, params.projectId]);
   const [liveActivityEvents, setLiveActivityEvents] = useState<
     Array<{
       sequence: number;
@@ -1160,12 +1184,15 @@ export default function ProjectPage() {
         attemptId?: string;
         error?: string;
         message?: string;
+        plan?: { effectProviderMode?: string | null };
       };
       if (!res.ok || !j.attemptId) {
         setStatus(pilotRealizationMessage(j.message ?? j.error));
         return;
       }
       setTravailD6AttemptId(j.attemptId);
+      setTravailD6Origin("fresh");
+      setTravailD6Mode(j.plan?.effectProviderMode ?? null);
     } finally {
       setTravailD6Busy(false);
     }
@@ -1198,16 +1225,20 @@ export default function ProjectPage() {
       if (!auth.ok) {
         setStatus(pilotRealizationMessage(aj.message ?? aj.error));
         setTravailD6AttemptId(null);
+        setTravailD6Origin(null);
+        setTravailD6Mode(null);
         return;
       }
       setStatus(
         authorizationOutcome({
           dispatchStatus: aj.dispatch?.status ?? null,
           attemptStatus: aj.status,
-          mode: "SCRIPTED",
+          mode: travailD6Mode,
         }),
       );
       setTravailD6AttemptId(null);
+      setTravailD6Origin(null);
+      setTravailD6Mode(null);
       selectSurface("execution");
     } finally {
       setTravailD6Busy(false);
@@ -1246,6 +1277,8 @@ export default function ProjectPage() {
           : pilotRealizationMessage(aj.message ?? aj.error),
       );
       setTravailD6AttemptId(null);
+      setTravailD6Origin(null);
+      setTravailD6Mode(null);
     } finally {
       setTravailD6Busy(false);
     }
@@ -3806,6 +3839,8 @@ export default function ProjectPage() {
                   setContractViewer(null);
                   setContractInstructionExpanded(false);
                   setTravailD6AttemptId(null);
+                  setTravailD6Origin(null);
+                  setTravailD6Mode(null);
                 }}
                 onOpenInExecution={() => {
                   setExecutionContractId(contractViewer.contractId);
@@ -3814,10 +3849,52 @@ export default function ProjectPage() {
                 onRequestExecute={
                   contractViewer.status === "READY" &&
                   !contractViewer.historical &&
-                  !contractLaunchBlocked(contractViewer)
-                    ? () => void prepareTravailD6()
+                  !contractLaunchBlocked(contractViewer) &&
+                  (Boolean(
+                    resumablePreparedAttempt(contractAttempts, {
+                      id: contractViewer.contractId,
+                      version: contractViewer.version,
+                      fingerprint: contractViewer.fingerprint,
+                    }),
+                  ) ||
+                    !existingAttemptBlocksNewPreparation(
+                      contractAttempts,
+                      contractViewer.contractId,
+                    ))
+                    ? () => {
+                        const resume = resumablePreparedAttempt(contractAttempts, {
+                          id: contractViewer.contractId,
+                          version: contractViewer.version,
+                          fingerprint: contractViewer.fingerprint,
+                        });
+                        if (resume) {
+                          setTravailD6AttemptId(resume.attemptId);
+                          setTravailD6Origin("resume");
+                          setTravailD6Mode(resume.plan.effectProviderMode ?? null);
+                          return;
+                        }
+                        void prepareTravailD6();
+                      }
                     : undefined
                 }
+                requestLabel={
+                  resumablePreparedAttempt(contractAttempts, {
+                    id: contractViewer.contractId,
+                    version: contractViewer.version,
+                    fingerprint: contractViewer.fingerprint,
+                  })
+                    ? "Reprendre la décision"
+                    : "Exécuter"
+                }
+                transmissionNote={contractTransmissionNote(
+                  Boolean(
+                    resumablePreparedAttempt(contractAttempts, {
+                      id: contractViewer.contractId,
+                      version: contractViewer.version,
+                      fingerprint: contractViewer.fingerprint,
+                    }),
+                  ),
+                )}
                 executeDisabled={
                   travailD6Busy || contractViewer.status !== "READY"
                 }
@@ -4144,7 +4221,10 @@ export default function ProjectPage() {
             onNo={() => void confirmTravailD6No()}
             onCancel={() => {
               const attemptId = travailD6AttemptId;
-              if (!attemptId) {
+              if (!attemptId || !consultationDismissReleases(travailD6Origin)) {
+                setTravailD6AttemptId(null);
+                setTravailD6Origin(null);
+                setTravailD6Mode(null);
                 setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
                 return;
               }
@@ -4162,6 +4242,8 @@ export default function ProjectPage() {
                   return;
                 }
                 setTravailD6AttemptId(null);
+                setTravailD6Origin(null);
+                setTravailD6Mode(null);
                 setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
               })();
             }}
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 789347fe..55f3f219 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -114,6 +114,7 @@ export function ContractViewer(props: {
   onClose: () => void;
   onOpenInExecution?: () => void;
   onRequestExecute?: () => void;
+  requestLabel?: string;
   executeDisabled?: boolean;
   transmissionNote?: string;
 }) {
@@ -401,11 +402,15 @@ export function ContractViewer(props: {
             <button
               type="button"
               className="btn"
-              data-testid="contract-request-execute"
+              data-testid={
+                props.requestLabel === "Reprendre la décision"
+                  ? "contract-resume-decision"
+                  : "contract-request-execute"
+              }
               disabled={props.executeDisabled}
               onClick={props.onRequestExecute}
             >
-              Exécuter
+              {props.requestLabel ?? "Exécuter"}
             </button>
           ) : (
             <p className="fig-cv-footer-note" data-testid="contract-execution-availability">
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index cbc195f9..97378757 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -15,12 +15,15 @@ import {
   attemptStatusLabel,
   attemptTone,
   authorizationOutcome,
+  consultationDismissReleases,
   contractLaunchBlocked,
   contractStatusLabel,
+  contractTransmissionNote,
   currentVersionsByKey,
   interventionStatusLabel,
   logicalContractHead,
   pilotRealizationMessage,
+  resumablePreparedAttempt,
   terminalLabel,
 } from "./realization-presentation";
 import {
@@ -192,6 +195,8 @@ export function CursorRealizationSurface(props: {
   const [instructionExpanded, setInstructionExpanded] = useState(false);
   const [confirmOpen, setConfirmOpen] = useState(false);
   const [pendingAttemptId, setPendingAttemptId] = useState<string | null>(null);
+  const [pendingOrigin, setPendingOrigin] = useState<"fresh" | "resume" | null>(null);
+  const [pendingMode, setPendingMode] = useState<string | null>(null);
   const [selectedAttempt, setSelectedAttempt] = useState<AttemptRow | null>(null);
   const [contractOpen, setContractOpen] = useState<Record<string, boolean>>({});
   const [interventionOpen, setInterventionOpen] = useState<Record<string, boolean>>({});
@@ -389,12 +394,15 @@ export function CursorRealizationSurface(props: {
         attemptId?: string;
         error?: string;
         message?: string;
+        plan?: { effectProviderMode?: string | null };
       };
       if (!res.ok || !j.attemptId) {
         showPilot(j.message ?? j.error);
         return;
       }
       setPendingAttemptId(j.attemptId);
+      setPendingOrigin("fresh");
+      setPendingMode(j.plan?.effectProviderMode ?? null);
       setSelectedContract(contract);
       setConfirmOpen(true);
       await reload();
@@ -403,6 +411,14 @@ export function CursorRealizationSurface(props: {
     }
   }

+  function resumePreparedDecision(contract: ContractRow, attemptId: string, mode: string | null) {
+    setPendingAttemptId(attemptId);
+    setPendingOrigin("resume");
+    setPendingMode(mode);
+    setSelectedContract(contract);
+    setConfirmOpen(true);
+  }
+
   async function confirmYes() {
     if (!pendingAttemptId || !selectedContract) return;
     setBusy(true);
@@ -433,6 +449,8 @@ export function CursorRealizationSurface(props: {
         showPilot(aj.message ?? aj.error);
         setConfirmOpen(false);
         setPendingAttemptId(null);
+        setPendingOrigin(null);
+        setPendingMode(null);
         await reload();
         return;
       }
@@ -441,10 +459,12 @@ export function CursorRealizationSurface(props: {
         authorizationOutcome({
           dispatchStatus: aj.dispatch?.status ?? null,
           attemptStatus: aj.status ?? null,
-          mode: "SCRIPTED",
+          mode: pendingMode,
         }),
       );
       setConfirmOpen(false);
+      setPendingOrigin(null);
+      setPendingMode(null);
       await reload();
     } finally {
       setBusy(false);
@@ -452,8 +472,11 @@ export function CursorRealizationSurface(props: {
   }

   async function cancelConsultation() {
-    if (!pendingAttemptId) {
+    if (!pendingAttemptId || !consultationDismissReleases(pendingOrigin)) {
       setConfirmOpen(false);
+      setPendingAttemptId(null);
+      setPendingOrigin(null);
+      setPendingMode(null);
       setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
       return;
     }
@@ -471,6 +494,8 @@ export function CursorRealizationSurface(props: {
       if (res.ok) {
         setConfirmOpen(false);
         setPendingAttemptId(null);
+        setPendingOrigin(null);
+        setPendingMode(null);
       }
       await reload();
     } finally {
@@ -515,6 +540,8 @@ export function CursorRealizationSurface(props: {
       }
       setConfirmOpen(false);
       setPendingAttemptId(null);
+      setPendingOrigin(null);
+      setPendingMode(null);
       await reload();
     } finally {
       setBusy(false);
@@ -740,8 +767,16 @@ export function CursorRealizationSurface(props: {
       }
     : null;
   const launchBlock = selectedContract ? contractLaunchBlocked(selectedContract.body) : null;
+  const selectedResume = selectedContract
+    ? resumablePreparedAttempt(attempts, {
+        id: selectedContract.id,
+        version: selectedContract.version,
+        fingerprint: selectedContract.fingerprint,
+      })
+    : null;
   const selectedExecutable =
     !!selectedContract &&
+    !selectedResume &&
     selectedContract.status === "READY" &&
     !selectedIsHistorical &&
     !launchBlock &&
@@ -751,6 +786,20 @@ export function CursorRealizationSurface(props: {
         attempt.plan.contractId === selectedContract.id &&
         ["COMPLETED", "AUTHORIZED", "DISPATCHED", "PREPARED", "AMBIGUOUS"].includes(attempt.status),
     );
+  const resumeDecision =
+    selectedResume &&
+    selectedContract &&
+    selectedContract.status === "READY" &&
+    !selectedIsHistorical &&
+    !launchBlock &&
+    selectedContract.currentApplicability?.applicable !== false
+      ? () =>
+          resumePreparedDecision(
+            selectedContract,
+            selectedResume.attemptId,
+            selectedResume.plan.effectProviderMode ?? null,
+          )
+      : undefined;
   const interventionCount = new Set(
     contracts.map((contract) => contract.interventionId).filter((id): id is string => !!id),
   ).size;
@@ -920,6 +969,17 @@ export function CursorRealizationSurface(props: {
                       Exécuter
                     </button>
                   ) : null}
+                  {resumeDecision ? (
+                    <button
+                      type="button"
+                      className="btn"
+                      data-testid="execution-resume-decision"
+                      disabled={busy}
+                      onClick={resumeDecision}
+                    >
+                      Reprendre la décision
+                    </button>
+                  ) : null}
                 </div>
               </>
             ) : (
@@ -1201,12 +1261,15 @@ export function CursorRealizationSurface(props: {
                   onToggleInstruction={() => setInstruction(!instructionExpanded)}
                   onClose={() => setInspection(false)}
                   onRequestExecute={
-                    selectedExecutable
-                      ? () => void prepareFromContract(selectedContract)
-                      : undefined
+                    resumeDecision
+                      ? resumeDecision
+                      : selectedExecutable
+                        ? () => void prepareFromContract(selectedContract)
+                        : undefined
                   }
-                  executeDisabled={busy || !selectedExecutable}
-                  transmissionNote="La transmission intégrale vers Cursor n'est pas encore établie. Le contrat inspecté reste la seule instruction."
+                  requestLabel={resumeDecision ? "Reprendre la décision" : "Exécuter"}
+                  executeDisabled={busy || (!selectedExecutable && !resumeDecision)}
+                  transmissionNote={contractTransmissionNote(Boolean(resumeDecision))}
                 />
               </>
             ) : selectedContract && !selectedAttempt ? (
@@ -1284,6 +1347,17 @@ export function CursorRealizationSurface(props: {
                     >
                       Consulter le contrat
                     </button>
+                    {resumeDecision ? (
+                      <button
+                        type="button"
+                        className="btn"
+                        data-testid="execution-resume-decision"
+                        disabled={busy}
+                        onClick={resumeDecision}
+                      >
+                        Reprendre la décision
+                      </button>
+                    ) : null}
                     {!selectedIsHistorical &&
                     (selectedContract.status === "DRAFT" ||
                       selectedContract.status === "NEEDS_REVISION") ? (
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index c0651bec..e1b2d7ac 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -211,6 +211,80 @@ export function contractLaunchBlocked(body: {
   return null;
 }

+export type DecisionAttempt = {
+  attemptId: string;
+  status: string;
+  fingerprint: string;
+  decisionId: string | null;
+  live?: {
+    runId?: string | null;
+    agentId?: string | null;
+    sendRequestedAt?: string | null;
+  } | null;
+  plan: {
+    contractId: string;
+    contractVersion: number;
+    effectProviderMode?: string | null;
+  };
+};
+
+export type DecisionContractIdentity = {
+  id: string;
+  version: number;
+  fingerprint: string;
+};
+
+function effectMayHaveStarted(attempt: DecisionAttempt): boolean {
+  return Boolean(
+    attempt.decisionId ||
+      attempt.live?.runId ||
+      attempt.live?.agentId ||
+      attempt.live?.sendRequestedAt,
+  );
+}
+
+/**
+ * One persisted PREPARED attempt can be authorized again after reload.
+ * Zero or several matches stay unresolved: the Pilot must not inherit another contract.
+ */
+export function resumablePreparedAttempt(
+  attempts: DecisionAttempt[],
+  contract: DecisionContractIdentity,
+): DecisionAttempt | null {
+  const matches = attempts.filter(
+    (attempt) =>
+      attempt.plan.contractId === contract.id &&
+      attempt.plan.contractVersion === contract.version &&
+      attempt.fingerprint === contract.fingerprint &&
+      attempt.status === "PREPARED" &&
+      !effectMayHaveStarted(attempt),
+  );
+  return matches.length === 1 ? matches[0] : null;
+}
+
+export function existingAttemptBlocksNewPreparation(
+  attempts: DecisionAttempt[],
+  contractId: string,
+): boolean {
+  return attempts.some(
+    (attempt) =>
+      attempt.plan.contractId === contractId &&
+      ["COMPLETED", "AUTHORIZED", "DISPATCHED", "PREPARED", "AMBIGUOUS"].includes(attempt.status),
+  );
+}
+
+/** Closing the dialog releases only a preparation opened in this consultation. */
+export function consultationDismissReleases(origin: "fresh" | "resume" | null): boolean {
+  return origin === "fresh";
+}
+
+export function contractTransmissionNote(decisionPending: boolean): string {
+  if (decisionPending) {
+    return "La décision n'est pas encore donnée. Le contrat inspecté reste la seule instruction.";
+  }
+  return "La transmission n'est pas encore demandée. Le contrat inspecté reste la seule instruction.";
+}
+
 export function authorizationOutcome(input: {
   refused?: boolean;
   dispatchStatus?: string | null;
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
index 83bbb5d8..29aab364 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
@@ -1,13 +1,19 @@
 import { describe, expect, it } from "vitest";
 import {
   attemptStatusLabel,
+  authorizationOutcome,
   contractStatusLabel,
   attemptTone,
+  consultationDismissReleases,
+  contractTransmissionNote,
   currentVersionsByKey,
+  existingAttemptBlocksNewPreparation,
   interventionStatusLabel,
   logicalContractHead,
   pilotRealizationMessage,
   presentPilotProse,
+  resumablePreparedAttempt,
+  type DecisionAttempt,
 } from "@/components/figma/realization-presentation";

 describe("realization presentation", () => {
@@ -73,3 +79,82 @@ describe("realization presentation", () => {
     expect(attemptTone("CANCELLED")).not.toBe("done");
   });
 });
+
+function attempt(partial: Partial<DecisionAttempt> & Pick<DecisionAttempt, "attemptId" | "status">): DecisionAttempt {
+  return {
+    fingerprint: "fp-current",
+    decisionId: null,
+    live: {},
+    plan: { contractId: "contract-1", contractVersion: 1, effectProviderMode: "LIVE" },
+    ...partial,
+  };
+}
+
+const contract = { id: "contract-1", version: 1, fingerprint: "fp-current" };
+
+describe("authorization continuity", () => {
+  it("keeps a fresh preparation when no attempt exists", () => {
+    expect(resumablePreparedAttempt([], contract)).toBeNull();
+    expect(existingAttemptBlocksNewPreparation([], contract.id)).toBe(false);
+  });
+
+  it("resumes the same prepared attempt after the list is loaded again", () => {
+    const prepared = attempt({ attemptId: "attempt-1", status: "PREPARED" });
+    expect(resumablePreparedAttempt([prepared], contract)?.attemptId).toBe("attempt-1");
+    expect(resumablePreparedAttempt([prepared], contract)?.attemptId).toBe(
+      resumablePreparedAttempt([prepared], contract)?.attemptId,
+    );
+  });
+
+  it("does not resume another contract, a divergent fingerprint, or an engaged attempt", () => {
+    const prepared = attempt({ attemptId: "attempt-1", status: "PREPARED" });
+    expect(resumablePreparedAttempt([prepared], { ...contract, id: "other" })).toBeNull();
+    expect(resumablePreparedAttempt([prepared], { ...contract, fingerprint: "other" })).toBeNull();
+    expect(resumablePreparedAttempt([prepared], { ...contract, version: 2 })).toBeNull();
+    expect(
+      resumablePreparedAttempt(
+        [attempt({ attemptId: "attempt-1", status: "PREPARED", decisionId: "decision-1" })],
+        contract,
+      ),
+    ).toBeNull();
+    expect(
+      resumablePreparedAttempt(
+        [attempt({ attemptId: "attempt-1", status: "PREPARED", live: { runId: "run-1" } })],
+        contract,
+      ),
+    ).toBeNull();
+    expect(
+      resumablePreparedAttempt(
+        [attempt({ attemptId: "attempt-1", status: "DISPATCHED" })],
+        contract,
+      ),
+    ).toBeNull();
+    expect(existingAttemptBlocksNewPreparation([prepared], contract.id)).toBe(true);
+  });
+
+  it("does not choose when two prepared attempts match", () => {
+    const attempts = [
+      attempt({ attemptId: "attempt-1", status: "PREPARED" }),
+      attempt({ attemptId: "attempt-2", status: "PREPARED" }),
+    ];
+    expect(resumablePreparedAttempt(attempts, contract)).toBeNull();
+  });
+
+  it("releases only a preparation opened in the current consultation", () => {
+    expect(consultationDismissReleases("fresh")).toBe(true);
+    expect(consultationDismissReleases("resume")).toBe(false);
+    expect(consultationDismissReleases(null)).toBe(false);
+  });
+
+  it("does not describe a live transmission as a scripted qualification", () => {
+    expect(
+      authorizationOutcome({ dispatchStatus: "DISPATCHED", attemptStatus: "DISPATCHED", mode: "LIVE" }),
+    ).toBe("La transmission a été demandée. La prise en charge n'est pas encore observée.");
+    expect(
+      authorizationOutcome({ dispatchStatus: "COMPLETED", attemptStatus: "COMPLETED", mode: "SCRIPTED" }),
+    ).toContain("qualification");
+    expect(authorizationOutcome({ refused: true })).toContain("Aucune action");
+    expect(contractTransmissionNote(true)).toContain("décision n'est pas encore donnée");
+    expect(contractTransmissionNote(false)).not.toContain("intégrale");
+  });
+});
```

## 12. Verdict

C5 — AUTHORIZATION CONTINUITY RESTORED — AWAITING PILOT DECISION.

C1–C4 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
LOT 1 NOT ACCEPTED.
LOT 2 IN PROGRESS.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
NOT ADOPTED.

STOP avant lot 3.

Prochaine action de Morris : ouvrir Exécution, reprendre la décision, inspecter, puis cliquer Oui lui-même.
