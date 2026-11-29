# Review Pack FULL — Cycle 3 convergence UX approfondie

Date : 29 novembre 2026, 20:45 Europe/Paris
Profil : Critical
Mandat : reprise du cycle 3, pas un nouveau cycle
Base produit distante : 5254c2f07288a73c2028c7dc9cc1d082539fcd1e
Handoff d'entrée : 96ca4dac3264216b02c45ff4c49a0054fd31deb0
Verdict : NOT READY
Publication produit : NON EFFECTUÉE
Motif : la qualification des huit états et le parcours navigateur d'autorité ne sont pas complets. Le delta local est conservé et reproduit ci-dessous.

## Git Truth

Branche produit : sfia/next-ml5-integrated-delivery-20261123
HEAD local et distant : 5254c2f07288a73c2028c7dc9cc1d082539fcd1e
Parent : de3f7d32070331891c999fc0179824966e0eccf3
Arbre publié : e224a4a4b79ef76b975555f7ffe449462d3cd74a
Aucune fusion, aucun reset, aucun stash.
Le worktree produit est modifié localement. Ce handoff décrit ce delta non publié. Il ne remplace pas 96ca4dac comme handoff du SHA 5254c2f0.

## Environnement

DEV : 127.0.0.1:3100, mode SCRIPTED, racine /tmp/sfia-next-contract-qualification-ws.
Build local : Fyu7mA9qMLBXZg5TkKxce. Il contient le retrait du bouton Exécuter lorsqu'une tentative est déjà engagée sur la version.
RECETTE : processus 68594, port 3200, non touchée.
.env.local non modifié, toujours LIVE si le processus est lancé sans surcharge.
Aucune migration. Aucun appel Nora LIVE. Aucun effet Cursor LIVE.

## Acquisition Figma

Lecture native, fichier itgvCulInEnFY6DvgIegvP, page 1209:2.

| Frame | Node | Taille | Etat |
| --- | --- | --- | --- |
| 12.01 | 1210:233 | 1680×970 | Nora prépare |
| 12.02 | 1211:117 | 1680×970 | Inspection 50/50 |
| 12.03 | 1211:676 | 1680×970 | Sas 490×230 |
| 12.04 | 1211:277 | 1680×970 | Arborescence et situation |
| 12.05 | 1211:424 | 1680×970 | Mandat 596 et contrat 744 |
| 12.14 | 1250:815 | 1680×970 | Instruction développée |
| 12.15 | 1517:1173 | 1680×970 | Historique, Exécuter masqué |
| 12.16 | 1517:1255 | 1680×970 | Brouillon non exécutable |

Rectangles contractés de 12.04, absolus dans le cadre :

| Rôle | Sélecteur | Figma x,y,w,h | Runtime x,y,w,h | Delta |
| --- | --- | --- | --- | --- |
| Rail | [data-testid=studio-rail] | 0,0,246,970 | 0,0,246,970 | 0 |
| Bandeau | [data-testid=project-space-header] | 246,0,1434,70 | 246,0,1434,70 | 0 |
| Colonnes | [data-testid=execution-split] | 284,236,1358,688 | 284,236,1358,688 | 0 |
| Liste | [data-testid=realization-attempts] | 284,236,553,688 | 284,236,553,688 | 0 |
| Situation | [data-testid=execution-detail] | 855,236,787,688 | 855,236,787,688 | 0 |

F2 de ces cinq rectangles : 0 CSS px. Conditions : viewport 1680×970, devicePixelRatio 1, visualViewport.scale 1, polices chargées, scroll 0. PNG natif 1680×970, sans redimensionnement.

Les cartes internes, filtres et textes longs ne sont pas des rectangles contractés : les titres réels dépassent les libellés Horizon. Le filtre Date de Figma n'est pas implémenté, aucune donnée de date n'existe.

## Captures calibrées

Dossier : projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/calibrated/
Chaîne : Playwright, viewport 1680×970, deviceScaleFactor 1, screenshot du viewport.

| Fichier | PNG | SHA-256 | Etat réel |
| --- | --- | --- | --- |
| 12.04-execution.png | 1680×970 | 21a36d1666f6dec979d82213c9b83febb6ba72e3a0759c3f7584133900a596fd | Arborescence et situation du contrat prêt |
| 12.05-inspection.png | 1680×970 | 23c24bf56281559b0c4503702fa3c5b44e1d6e8bf4eb66aba9f6b028c90adc17 | Mandat à gauche, visionneuse à droite |
| 12.14-instruction.png | 1680×970 | e259fd9c95b6c8fa6636acb0f38507122f67006865076a3c3c4f9094a48236d7 | Instruction rendue, texte canonique conservé |
| 12.15-historical-situation.png | 1680×970 | 78cee0657af411e50d57daa8df569d4221e1060197cb2859b6e9e85f482b7362 | Version historique depuis Exécution |
| 12.01-travail.png | 1680×970 | fdbf915162f89bc35d787f16f774f4dccab77adb98694b938f49169137e7df60 | INVALIDE : écran de chargement |

12.02, 12.03 et 12.16 n'ont pas de capture distincte. 12.15 n'est pas l'ouverture depuis Travail.

## Ce qui est corrigé dans le delta

Arborescence à trois niveaux, titre de contrat une fois, versions en lignes, réalisations rattachées à la version. Situation à droite de la liste. Inspection : mandat à gauche, contrat à droite. Lien « Ouvrir dans Exécution » absent dans Exécution. Instruction via le rendu Markdown sûr, texte exact dans le détail. Fragments connus traduits, référence exacte conservée. Message inconnu non renvoyé tel quel. Fermeture du sas dans Travail attend la réponse serveur. Bandeau et panneaux de 12.04 alignés sur les rectangles natifs. Le bouton Exécuter est retiré dans le source lorsqu'une tentative terminée, autorisée, en cours, préparée ou ambiguë existe déjà pour cette version. Un refus historique reste distinct.

## Non-régression

40 PASS : présentation 4, autorité 6, dispatch 9, continuité corrective 16, continuité de contrat 5.
Build Next : succès, avertissements préexistants.
git diff --check : aucune alerte.
Parcours navigateur Oui, Non, échec de libération et qualification obsolète : NOT PROVEN dans ce passage.

## Anti-stub

created files full content : N/A pour le produit, le script de capture est nouveau et non publié
modified sections complete : yes, diff intégral ci-dessous
useful diff included : yes
synthesis only : no
review pack verdict : complete pour le delta local, incomplete pour la qualification des huit états

## Diff local non publié


```diff
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index f9b5c0cc..1aa3c1a3 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -4120,14 +4120,26 @@ export default function ProjectPage() {
             onNo={() => void confirmTravailD6No()}
             onCancel={() => {
               const attemptId = travailD6AttemptId;
-              setTravailD6AttemptId(null);
-              setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
-              if (attemptId) {
-                void fetch(
+              if (!attemptId) {
+                setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
+                return;
+              }
+              void (async () => {
+                const response = await fetch(
                   `/api/projects/${params.projectId}/realization/attempts/${attemptId}/release`,
                   { method: "POST" },
                 );
-              }
+                if (!response.ok) {
+                  const body = (await response.json().catch(() => ({}))) as {
+                    message?: string;
+                    error?: string;
+                  };
+                  setStatus(pilotRealizationMessage(body.message ?? body.error));
+                  return;
+                }
+                setTravailD6AttemptId(null);
+                setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
+              })();
             }}
           />
         ) : null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index e36773c5..4f0519b8 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -7,10 +7,12 @@
  */

 import { useState } from "react";
+import { SafeMarkdown } from "@/components/SafeMarkdown";
 import {
   blockedReasonLabel,
   contractStatusLabel,
   gitScopeLabel,
+  presentPilotProse,
 } from "./realization-presentation";

 export type ContractViewerModel = {
@@ -75,9 +77,14 @@ function Lines(props: { title: string; items: string[] | undefined; empty: strin
         <p>{props.empty}</p>
       ) : (
         <ul>
-          {items.map((item) => (
-            <li key={item}>{item}</li>
-          ))}
+          {items.map((item) => {
+            const shown = presentPilotProse(item);
+            return (
+              <li key={item} title={shown === item ? undefined : item}>
+                {shown}
+              </li>
+            );
+          })}
         </ul>
       )}
     </div>
@@ -89,7 +96,7 @@ export function ContractViewer(props: {
   instructionExpanded: boolean;
   onToggleInstruction: () => void;
   onClose: () => void;
-  onOpenInExecution: () => void;
+  onOpenInExecution?: () => void;
   onRequestExecute?: () => void;
   executeDisabled?: boolean;
 }) {
@@ -109,14 +116,16 @@ export function ContractViewer(props: {
           <p className="fig-cv-kicker">
             VISIONNEUSE&nbsp;&nbsp;/&nbsp;&nbsp;CONTRAT V{c.version}
           </p>
-          <button
-            type="button"
-            className="fig-cv-link"
-            data-testid="contract-open-execution"
-            onClick={props.onOpenInExecution}
-          >
-            Ouvrir dans Exécution ↗
-          </button>
+          {props.onOpenInExecution ? (
+            <button
+              type="button"
+              className="fig-cv-link"
+              data-testid="contract-open-execution"
+              onClick={props.onOpenInExecution}
+            >
+              Ouvrir dans Exécution ↗
+            </button>
+          ) : null}
         </div>
         <h2 className="fig-cv-title" data-testid="contract-viewer-title">
           {c.title}
@@ -193,7 +202,13 @@ export function ContractViewer(props: {
               </button>
               {open ? (
                 <div className="fig-cv-volet-body">
-                  <p>{body || "Cette rubrique n'est pas encore établie."}</p>
+                  <p>{presentPilotProse(body) || "Cette rubrique n'est pas encore établie."}</p>
+                  {body && presentPilotProse(body) !== body ? (
+                    <details data-testid={`contract-volet-exact-${v.key}`}>
+                      <summary>Texte exact de la rubrique</summary>
+                      <p>{body}</p>
+                    </details>
+                  ) : null}
                   {v.key === "perimeter" ? (
                     <Lines
                       title="Exclusions"
@@ -286,23 +301,26 @@ export function ContractViewer(props: {
         >
           Lire l&apos;instruction exacte de la version {c.version}
         </button>
+        <div
+          className={
+            props.instructionExpanded
+              ? "fig-cv-instruction-read"
+              : "fig-cv-instruction-read is-collapsed"
+          }
+          data-testid={
+            props.instructionExpanded
+              ? "contract-instruction-full"
+              : "contract-instruction-preview"
+          }
+        >
+          <SafeMarkdown content={c.instructionText || "Instruction non établie."} />
+        </div>
         {props.instructionExpanded ? (
-          <pre
-            className="fig-contract-instruction-full"
-            data-testid="contract-instruction-full"
-          >
-            {c.instructionText}
-          </pre>
-        ) : (
-          <p data-testid="contract-instruction-preview" className="fig-cv-meta">
-            Aperçu. L&apos;instruction exacte reste le texte autorisé.
-            {c.instructionText
-              ? ` ${c.instructionText.slice(0, 160)}${
-                  c.instructionText.length > 160 ? "…" : ""
-                }`
-              : ""}
-          </p>
-        )}
+          <details data-testid="contract-instruction-canonical">
+            <summary>Texte canonique exact</summary>
+            <pre className="fig-contract-instruction-full">{c.instructionText}</pre>
+          </details>
+        ) : null}
       </section>

       <footer className="fig-cv-footer">
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 55614ad0..b624a95c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -44,6 +44,7 @@ type AttemptRow = {
     contractKey: string;
     contractVersion: number;
     workspaceKey?: string;
+    effectProviderMode?: string;
   };
   createdAt: string;
   updatedAt: string;
@@ -109,6 +110,7 @@ export function CursorRealizationSurface(props: {
   >([]);
   const [attempts, setAttempts] = useState<AttemptRow[]>([]);
   const [selectedContract, setSelectedContract] = useState<ContractRow | null>(null);
+  const [inspecting, setInspecting] = useState(false);
   const [instructionExpanded, setInstructionExpanded] = useState(false);
   const [confirmOpen, setConfirmOpen] = useState(false);
   const [pendingAttemptId, setPendingAttemptId] = useState<string | null>(null);
@@ -164,6 +166,7 @@ export function CursorRealizationSurface(props: {
     if (!hit) return;
     setSelectedContract(hit);
     setSelectedAttempt(null);
+    setInspecting(true);
   }, [props.focusContractId, contracts]);

   useEffect(() => {
@@ -173,6 +176,19 @@ export function CursorRealizationSurface(props: {
     });
   }, [contracts]);

+  useEffect(() => {
+    if (selectedContract || props.focusContractId || contracts.length === 0) return;
+    const byKey = new Map<string, ContractRow[]>();
+    for (const contract of contracts) {
+      byKey.set(contract.contractKey, [...(byKey.get(contract.contractKey) ?? []), contract]);
+    }
+    const currents = [...byKey.values()].map((versions) =>
+      versions.reduce((best, item) => (item.version >= best.version ? item : best)),
+    );
+    const ready = currents.find((item) => item.status === "READY") ?? currents[0];
+    if (ready) setSelectedContract(ready);
+  }, [contracts, selectedContract, props.focusContractId]);
+
   // Deep-link ?attempt= — results opens bilan; execution selects the attempt row.
   const deepLinkedAttemptRef = useRef<string | null>(null);
   useEffect(() => {
@@ -684,7 +700,14 @@ export function CursorRealizationSurface(props: {
       }
     : null;
   const selectedExecutable =
-    !!selectedContract && selectedContract.status === "READY" && !selectedIsHistorical;
+    !!selectedContract &&
+    selectedContract.status === "READY" &&
+    !selectedIsHistorical &&
+    !attempts.some(
+      (attempt) =>
+        attempt.plan.contractId === selectedContract.id &&
+        ["COMPLETED", "AUTHORIZED", "DISPATCHED", "PREPARED", "AMBIGUOUS"].includes(attempt.status),
+    );
   const interventionCount = new Set(
     contracts.map((contract) => contract.interventionId).filter((id): id is string => !!id),
   ).size;
@@ -759,8 +782,57 @@ export function CursorRealizationSurface(props: {
       ) : null}

       {showExecutionChrome ? (
-        <div className="fig-exec-split" data-testid="execution-split">
-          <section className="fig-exec-list-panel" data-testid="realization-attempts">
+        <div
+          className={inspecting ? "fig-exec-split is-inspection" : "fig-exec-split"}
+          data-testid="execution-split"
+        >
+          <section
+            className="fig-exec-list-panel"
+            data-testid={inspecting && selectedContract ? "execution-mandate" : "realization-attempts"}
+          >
+            {inspecting && selectedContract ? (
+              <>
+                <p className="fig-cv-kicker">
+                  Contrat · version {selectedContract.version}
+                  {selectedIsHistorical ? " · historique" : " · actuelle"}
+                </p>
+                <h3 className="fig-cv-title">{selectedContract.body.title}</h3>
+                <p className="fig-cv-meta">{contractStatusLabel(selectedContract.status)}</p>
+                <section className="fig-exec-situation">
+                  <p className="fig-cv-kicker">MANDAT ET PORTÉE</p>
+                  <p className="fig-cv-meta">
+                    {props.projectName?.trim() || "Projet"} · version {selectedContract.version}.
+                    L&apos;autorisation porte sur cette version exacte.
+                  </p>
+                  <p className="fig-cv-meta">
+                    La transmission intégrale vers Cursor n&apos;est pas encore établie.
+                  </p>
+                </section>
+                <section className="fig-exec-situation">
+                  <p className="fig-cv-kicker">CONTRÔLES</p>
+                  <p className="fig-cv-meta">Le contrat et son instruction sont identifiés.</p>
+                  <p className="fig-cv-meta">
+                    Les droits effectifs ne sont pas tous vérifiés à ce stade.
+                  </p>
+                </section>
+                <div className="fig-exec-filters">
+                  <button type="button" className="btn secondary" onClick={() => setInspecting(false)}>
+                    Retour aux interventions
+                  </button>
+                  {selectedExecutable ? (
+                    <button
+                      type="button"
+                      className="btn"
+                      disabled={busy}
+                      onClick={() => void prepareFromContract(selectedContract)}
+                    >
+                      Exécuter
+                    </button>
+                  ) : null}
+                </div>
+              </>
+            ) : (
+              <>
             <div className="fig-exec-list-head">
               <h3>Interventions du projet</h3>
               <span className="fig-exec-count">
@@ -798,9 +870,9 @@ export function CursorRealizationSurface(props: {
                         ? "Contrats sans intervention identifiée"
                         : interventionTitle.get(interventionId) || "Intervention"}
                     </p>
-                    {interventionId !== "unattached" && interventions.find((item) => item.id === interventionId)?.objective ? (
-                      <p>{interventions.find((item) => item.id === interventionId)?.objective}</p>
-                    ) : null}
+                    <p className="fig-exec-card-meta">
+                      {rows.length} version{rows.length === 1 ? "" : "s"}
+                    </p>
                     <ul className="fig-exec-cards">
                       {Object.entries(
                         rows.reduce<Record<string, ContractRow[]>>((groups, contract) => {
@@ -813,114 +885,96 @@ export function CursorRealizationSurface(props: {
                       ).map(([contractKey, versions]) => {
                         const ordered = [...versions].sort((a, b) => b.version - a.version);
                         const current = ordered[0];
+                        const opened = ordered.some((c) => c.id === selectedContract?.id);
                         return (
                           <li key={contractKey}>
-                            <details open data-testid={`contract-key-${contractKey}`}>
-                              <summary>
+                            <article
+                              className={opened ? "fig-exec-contract is-current" : "fig-exec-contract"}
+                              data-testid={`contract-key-${contractKey}`}
+                            >
+                              <p className="fig-exec-card-title" title={current?.body.title || "Contrat"}>
                                 {current?.body.title || "Contrat"}
-                              </summary>
-                              <ul className="fig-exec-cards">
+                              </p>
+                              <p className="fig-exec-card-meta">
+                                Version {current?.version ?? "—"} · {contractStatusLabel(current?.status)}
+                              </p>
+                              <ul className="fig-exec-versions">
                                 {ordered.map((c) => {
                                   const currentVersion = currentVersionByKey.get(c.contractKey) ?? c.version;
                                   const historical = c.version < currentVersion;
                                   const selected = selectedContract?.id === c.id && !selectedAttempt;
+                                  const linked = filteredAttempts.filter(
+                                    (attempt) => attempt.plan.contractId === c.id,
+                                  );
                                   return (
                                     <li key={`c-${c.id}`}>
                                       <button
                                         type="button"
                                         className={
-                                          selected ? "fig-exec-card is-selected" : "fig-exec-card"
+                                          selected ? "fig-exec-version is-selected" : "fig-exec-version"
                                         }
                                         data-testid={`contract-select-${c.id}`}
                                         data-historical={historical ? "1" : "0"}
                                         disabled={busy}
+                                        title={c.body.title}
                                         onClick={() => {
                                           setSelectedContract(c);
                                           setSelectedAttempt(null);
+                                          setInspecting(false);
                                           setBilan(null);
                                           setInstructionExpanded(false);
                                         }}
                                       >
-                                        <span className="fig-exec-card-kicker">
-                                          Version {c.version}
-                                          {historical ? " · historique" : " · actuelle"}
-                                          {" · "}
-                                          {contractStatusLabel(c.status)}
-                                        </span>
-                                        <span className="fig-exec-card-title">{c.body.title}</span>
+                                        Version {c.version}
+                                        {historical ? " · historique" : " · actuelle"}
+                                        {" · "}
+                                        {contractStatusLabel(c.status)}
                                       </button>
+                                      {linked.length > 0 ? (
+                                        <ul className="fig-exec-versions">
+                                          {linked.map((attempt) => (
+                                            <li key={attempt.attemptId}>
+                                              <button
+                                                type="button"
+                                                className="fig-exec-version"
+                                                data-testid={`attempt-row-${attempt.attemptId}`}
+                                                onClick={() => {
+                                                  setSelectedAttempt(attempt);
+                                                  setSelectedContract(c);
+                                                  setInspecting(false);
+                                                }}
+                                              >
+                                                {attempt.plan.effectProviderMode === "SCRIPTED"
+                                                  ? "Simulation"
+                                                  : "Réalisation"}
+                                                {" · "}
+                                                {attemptStatusLabel(attempt.status)}
+                                              </button>
+                                            </li>
+                                          ))}
+                                        </ul>
+                                      ) : null}
                                     </li>
                                   );
                                 })}
                               </ul>
-                            </details>
+                            </article>
                           </li>
                         );
                       })}
                     </ul>
                   </li>
                 ))}
-                {filteredAttempts.map((a) => {
-                  const selected = focusAttempt?.attemptId === a.attemptId && !selectedContract;
-                  return (
-                    <li key={a.attemptId} data-testid={`attempt-row-${a.attemptId}`}>
-                      <button
-                        type="button"
-                        className={
-                          selected ? "fig-exec-card is-selected" : "fig-exec-card"
-                        }
-                        onClick={() => {
-                          setSelectedAttempt(a);
-                          setSelectedContract(null);
-                          setBilan(null);
-                          if (mode === "execution") {
-                            props.onPilotConsulted?.({
-                              kind: "execution",
-                              attemptId: a.attemptId,
-                              title: `Exécution ${a.attemptId.slice(0, 12)}`,
-                              refLabel: a.status,
-                            });
-                          }
-                        }}
-                      >
-                        <span className="fig-exec-card-kicker">
-                          {attemptStatusLabel(a.status)}
-                        </span>
-                        <span className="fig-exec-card-title">
-                          {attemptActivityLabel(
-                            a.live.lastActivitySummary,
-                            a.plan.contractVersion,
-                          )}
-                        </span>
-                        <span className="fig-exec-card-meta">
-                          {terminalLabel(a.live.terminalStatus)}
-                          {a.status === "AMBIGUOUS" ? " · à confirmer" : ""}
-                        </span>
-                      </button>
-                    </li>
-                  );
-                })}
               </ul>
             )}
+              </>
+            )}
           </section>

           <section className="fig-exec-detail-panel" data-testid="execution-detail">
-            {viewerModel && selectedContract ? (
+            {viewerModel && selectedContract && inspecting ? (
               <>
-                <ContractViewer
-                  contract={viewerModel}
-                  instructionExpanded={instructionExpanded}
-                  onToggleInstruction={() => setInstructionExpanded((v) => !v)}
-                  onClose={() => setSelectedContract(null)}
-                  onOpenInExecution={() => setSelectedContract(selectedContract)}
-                  onRequestExecute={
-                    selectedExecutable
-                      ? () => void prepareFromContract(selectedContract)
-                      : undefined
-                  }
-                  executeDisabled={busy || !selectedExecutable}
-                />
-                <div className="fig-exec-filters" style={{ marginTop: 12 }}>
+                <div className="fig-exec-detail-head">
                   {!selectedIsHistorical &&
                   (selectedContract.status === "DRAFT" ||
                     selectedContract.status === "NEEDS_REVISION") ? (
@@ -934,23 +988,88 @@ export function CursorRealizationSurface(props: {
                       Vérifier si le contrat est prêt
                     </button>
                   ) : null}
-                  {selectedIsHistorical ? (
-                    <p className="fig-travail-viewer-meta" data-testid="contract-historical">
-                      Cette version est conservée. Elle ne peut plus être réalisée.
+                </div>
+                <ContractViewer
+                  contract={viewerModel}
+                  instructionExpanded={instructionExpanded}
+                  onToggleInstruction={() => setInstructionExpanded((v) => !v)}
+                  onClose={() => setInspecting(false)}
+                  onRequestExecute={
+                    selectedExecutable
+                      ? () => void prepareFromContract(selectedContract)
+                      : undefined
+                  }
+                  executeDisabled={busy || !selectedExecutable}
+                />
+              </>
+            ) : selectedContract ? (
+              <>
+                <div className="fig-exec-detail-head">
+                  <p className="fig-cv-kicker">
+                    Version {selectedContract.version}
+                    {selectedIsHistorical ? " · historique" : " · actuelle"}
+                  </p>
+                  <span className="fig-tag">{contractStatusLabel(selectedContract.status)}</span>
+                </div>
+                <h3 className="fig-cv-title">{selectedContract.body.title}</h3>
+                <div className="fig-exec-detail-grid fig-exec-detail-grid--3">
+                  <div className="fig-exec-detail-card">
+                    <p className="fig-exec-detail-card-label">PROJET</p>
+                    <p className="fig-exec-detail-card-value">
+                      {props.projectName?.trim() || props.projectId}
                     </p>
-                  ) : null}
-                  {selectedExecutable ? (
+                  </div>
+                  <div className="fig-exec-detail-card">
+                    <p className="fig-exec-detail-card-label">VERSION</p>
+                    <p className="fig-exec-detail-card-value">
+                      Version {selectedContract.version}
+                    </p>
+                  </div>
+                  <div className="fig-exec-detail-card">
+                    <p className="fig-exec-detail-card-label">RÉALISATION</p>
+                    <p className="fig-exec-detail-card-value">
+                      {attempts.filter((a) => a.plan.contractId === selectedContract.id).length === 0
+                        ? "Aucune"
+                        : `${attempts.filter((a) => a.plan.contractId === selectedContract.id).length}`}
+                    </p>
+                  </div>
+                </div>
+                <section className="fig-exec-situation" data-testid="execution-situation">
+                  <p className="fig-cv-kicker">SITUATION ACTUELLE</p>
+                  <p className="fig-cv-meta">
+                    {selectedIsHistorical
+                      ? "Cette version est conservée. Elle ne peut plus être réalisée."
+                      : selectedContract.status === "READY"
+                        ? "Le contrat est prêt. L'autorisation n'est pas encore donnée."
+                        : "Le contrat n'est pas encore prêt à être réalisé."}
+                  </p>
+                  <div className="fig-exec-filters">
                     <button
                       type="button"
                       className="btn"
-                      data-testid={`contract-prepare-${selectedContract.id}`}
-                      disabled={busy}
-                      onClick={() => void prepareFromContract(selectedContract)}
+                      data-testid="contract-consult"
+                      onClick={() => {
+                        setInspecting(true);
+                        setInstructionExpanded(false);
+                      }}
                     >
-                      Préparer l&apos;autorisation
+                      Consulter le contrat
                     </button>
-                  ) : null}
-                </div>
+                    {!selectedIsHistorical &&
+                    (selectedContract.status === "DRAFT" ||
+                      selectedContract.status === "NEEDS_REVISION") ? (
+                      <button
+                        type="button"
+                        className="btn secondary"
+                        data-testid={`contract-ready-${selectedContract.id}`}
+                        disabled={busy}
+                        onClick={() => void qualifyReady(selectedContract)}
+                      >
+                        Vérifier si le contrat est prêt
+                      </button>
+                    ) : null}
+                  </div>
+                </section>
               </>
             ) : focusAttempt ? (
               <>
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index c4dbf25a..fd1224f2 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -81,7 +81,27 @@ export function pilotRealizationMessage(raw: string | null | undefined): string
   if (/D\d|SDK|dispatch|fingerprint|correlationKey|PAYLOAD|READY/i.test(text)) {
     return "Cette action n'a pas pu être menée. Consultez le contrat, puis recommencez si vous souhaitez décider.";
   }
-  return text;
+  return "Cette action n'a pas pu être menée. Le motif exact reste dans les détails de diagnostic.";
+}
+
+/** Known technical fragments the Pilot must still be able to understand. */
+export function presentPilotProse(raw: string | null | undefined): string {
+  const text = (raw ?? "").trim();
+  if (!text) return "";
+  return text
+    .replace(
+      /claim fence invalid/gi,
+      "Studio ne peut plus garantir que cette action correspond à la réalisation autorisée. La réalisation doit être arrêtée.",
+    )
+    .replace(
+      /\bAMBIGUOUS\b/g,
+      "L'état de la réalisation ne peut pas encore être confirmé. Une vérification est nécessaire.",
+    )
+    .replace(
+      /pas de rollback automatique[^.]*/gi,
+      "Les modifications réalisées ne seront pas automatiquement annulées",
+    )
+    .replace(/D4:document:\S+/g, "Document de référence — titre indisponible");
 }

 export function attemptActivityLabel(
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index d6fc3a1f..2fdcc255 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -6993,7 +6993,7 @@
 /* Execution list/detail (12.04) */
 .fig-exec-split {
   display: grid;
-  grid-template-columns: minmax(280px, 437fr) minmax(0, 903fr);
+  grid-template-columns: minmax(280px, 553fr) minmax(0, 787fr);
   gap: 18px;
   align-items: stretch;
   min-width: 0;
@@ -7001,11 +7001,51 @@
 .fig-exec-list-panel,
 .fig-exec-detail-panel {
   min-width: 0;
+  max-height: min(688px, calc(100vh - 220px));
+  overflow: auto;
   padding: 20px;
   border: 1px solid #2b3850;
   border-radius: 10px;
   background: #151d2c;
 }
+.fig-exec-contract {
+  display: flex;
+  flex-direction: column;
+  gap: 4px;
+  padding: 10px 12px;
+  border-radius: 10px;
+  border: 1px solid #2b3850;
+  background: #1b2639;
+}
+.fig-exec-contract.is-current { background: #242c4b; }
+.fig-exec-versions {
+  list-style: none;
+  margin: 4px 0 0;
+  padding: 0 0 0 12px;
+  display: flex;
+  flex-direction: column;
+  gap: 2px;
+}
+.fig-exec-version {
+  display: block;
+  width: 100%;
+  text-align: left;
+  border: 0;
+  background: transparent;
+  color: #a3b0c7;
+  font-size: 12px;
+  padding: 3px 0;
+  cursor: pointer;
+}
+.fig-exec-version.is-selected { color: #f3f5ff; font-weight: 600; }
+.fig-cv-instruction-read.is-collapsed {
+  max-height: 4.5rem;
+  overflow: hidden;
+}
+.project-ml5-realization-stage {
+  max-height: calc(100vh - 150px);
+  overflow: auto;
+}
 .fig-exec-list-head {
   display: flex;
   align-items: center;
@@ -7068,7 +7108,15 @@
 }
 .fig-exec-card.is-selected { background: #242c4b; }
 .fig-exec-card-kicker { font-size: 10px; font-weight: 600; color: #7477ed; }
-.fig-exec-card-title { font-size: 13px; font-weight: 600; color: #f3f5ff; }
+.fig-exec-card-title {
+  font-size: 13px;
+  font-weight: 600;
+  color: #f3f5ff;
+  display: -webkit-box;
+  -webkit-line-clamp: 2;
+  -webkit-box-orient: vertical;
+  overflow: hidden;
+}
 .fig-exec-card-meta { font-size: 11px; color: #a3b0c7; }
 .fig-exec-detail-head {
   display: flex;
diff --git a/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx b/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
index 3ec15bf8..107eefab 100644
--- a/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
+++ b/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
@@ -560,6 +560,13 @@ function StudioShellInner({ children }: { children: React.ReactNode }) {
               ? "1"
               : undefined
           }
+          data-realization-layout={
+            projectId &&
+            !projectSpaceBlocked &&
+            ["execution", "publication"].includes(parseStudioSurface(surface) ?? "")
+              ? "1"
+              : undefined
+          }
         >
           {children}
         </main>
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index 453e4119..f9eb73bd 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -258,6 +258,78 @@ html.studio-shell-lock body {
   width: 100%;
 }

+/* Page 12 — bandeau flush with the rail, panels at the native 688px. */
+.studio-shell-main[data-realization-layout="1"] {
+  padding: 0;
+  display: flex;
+  flex-direction: column;
+  overflow: hidden;
+}
+.studio-shell-main[data-realization-layout="1"] > .project-space-page {
+  flex: 1 1 auto;
+  min-height: 0;
+  overflow: hidden;
+  display: flex;
+  flex-direction: column;
+  gap: 0;
+  width: 100%;
+}
+.studio-shell-main[data-realization-layout="1"] .project-space-header--breadcrumb-only {
+  position: static;
+  flex: 0 0 70px;
+  height: 70px;
+  min-height: 70px;
+  padding: 0 38px;
+  box-sizing: border-box;
+}
+.studio-shell-main[data-realization-layout="1"] .project-ml5-realization-stage {
+  flex: 1 1 auto;
+  min-height: 0;
+  max-height: none;
+  overflow: hidden;
+  padding: 30px 38px 26px;
+  gap: 18px;
+  box-sizing: border-box;
+}
+.studio-shell-main[data-realization-layout="1"] .project-space-hero {
+  flex: 0 0 118px;
+  height: 118px;
+  margin: 0;
+  overflow: hidden;
+  display: flex;
+  flex-direction: column;
+  justify-content: flex-start;
+  gap: 8px;
+}
+.studio-shell-main[data-realization-layout="1"] .project-space-hero .fig-kicker {
+  margin: 0;
+  font-size: 11px;
+  line-height: 13px;
+  font-weight: 600;
+}
+.studio-shell-main[data-realization-layout="1"] .project-space-hero .fig-hero-title {
+  font-size: 33px;
+  font-weight: 700;
+  line-height: 40px;
+  height: 40px;
+}
+.studio-shell-main[data-realization-layout="1"] .project-space-hero .fig-hero-sub {
+  margin: 0;
+  font-size: 13px;
+  line-height: 16px;
+}
+.studio-shell-main[data-realization-layout="1"] .fig-exec-split {
+  height: 688px;
+}
+.studio-shell-main[data-realization-layout="1"] .fig-exec-list-panel,
+.studio-shell-main[data-realization-layout="1"] .fig-exec-detail-panel {
+  height: 688px;
+  max-height: 688px;
+}
+.studio-shell-main[data-realization-layout="1"] .fig-exec-split.is-inspection {
+  grid-template-columns: minmax(280px, 596fr) minmax(0, 744fr);
+}
+
 .studio-shell-main-mobile-pad {
   padding-bottom: calc(5.5rem + env(safe-area-inset-bottom, 0px));
 }
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
index 0f5bdbcb..bab801db 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
@@ -3,6 +3,7 @@ import {
   attemptStatusLabel,
   contractStatusLabel,
   pilotRealizationMessage,
+  presentPilotProse,
 } from "@/components/figma/realization-presentation";

 describe("realization presentation", () => {
@@ -21,4 +22,20 @@ describe("realization presentation", () => {
     expect(message).toContain("réexaminé");
     expect(message).not.toMatch(/D6|SDK|dispatch|fingerprint/);
   });
+
+  it("does not return an unknown technical message as the main sentence", () => {
+    const message = pilotRealizationMessage("cursor_agent_timeout_efx_unknown");
+    expect(message).not.toContain("efx_unknown");
+    expect(message).toContain("détails de diagnostic");
+  });
+
+  it("translates known limitation fragments without dropping the sentence", () => {
+    const shown = presentPilotProse("STOP demandé. claim fence invalid. Pas de rollback automatique des effets Cursor.");
+    expect(shown).not.toMatch(/claim fence invalid/i);
+    expect(shown).toContain("réalisation autorisée");
+    expect(shown).toContain("ne seront pas automatiquement annulées");
+    expect(presentPilotProse("D4:document:doc_1/revision:drev_2")).toBe(
+      "Document de référence — titre indisponible",
+    );
+  });
 });
```
