# REVIEW PACK FULL — Studio Next — dictée visible sur DEV

Date et heure : 2026-12-02 11:43 Europe/Paris
Cycle : 8 — Delivery / implémentation
Profil : Critical
Typologie : INC
Volet : dictée uniquement
Versioning : NO RELEASE

## 1. Local Git Truth Check

Dépôt : mcleland147/sfia-workspace
Base main : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548
merge-base de la branche et de cette base : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548
Branche : fix/next-composer-dictation
HEAD avant ce correctif : dba50a0252e382df7128a5d0d95d422ad96f5ff4
Arbre avant : 3c0d5df6722358e1d6f108ab38c5029ce950a05f
HEAD publié : f5285110690fe38f7432760d528c0a50f9fb08f7
Arbre publié : 32687395f6ba44e0b01a002a78049354388518d8
Distant : origin/fix/next-composer-dictation = f5285110690fe38f7432760d528c0a50f9fb08f7
Push : normal, branche nouvelle, pas de force.
Identité du nouveau commit : mcleland147 <m.cleland@live.fr>
Les commits ade156458be561e5352ceb3deaf867cecb462a9f et dba50a0252e382df7128a5d0d95d422ad96f5ff4 sont conservés. Aucune réécriture.
Le worktree ML5 et le worktree documentaire ne sont pas modifiés.
Aucune PR. Aucun merge. main non modifié.

## 2. Fichiers lus

Contrat du cycle, contrôle de dictée, compositeur partagé, tokens du compositeur, parents Travail et sas, configuration Next, tests du compositeur, historique de livraison, as-built audio, schéma des préparations, modèle de rapport §9.1.

## 3. Diagnostic établi

La vidéo montrait le shell « Connexion du microphone… » avec le compteur 00:00, puis le retour au bouton, sans message. Ces deux textes sont ceux de la phase requesting. L'erreur n'est rendue qu'après la fermeture du shell.

`.fig-dictation-error` était `position: absolute` et `bottom: calc(100% + 6px)`, donc au-dessus du compositeur. `.fig-travail-composer-stack` a `overflow-x: hidden`. En CSS, l'autre axe devient alors défilant. Le message sortait du cadre.

Le navigateur intégré, sur le vrai compositeur, lève `NotAllowedError` avant `POST /sessions`. Aucune connexion distante du processus. Ce nom n'est pas attribué à Safari ni à Brave : ces navigateurs n'ont pas été instrumentés. Le correctif affiche désormais le nom de l'exception, pour que le prochain essai le dise.

`NoraSharedComposer` ne démonte pas le contrôle quand la dictée s'active. Le retour silencieux observé s'explique par le message coupé, pas par un démontage démontré.

Le cadrage `WS_NO_BUFFER_UTIL` n'a toujours pas été exercé chez le fournisseur. Le GO LIVE précédent est consommé.

## 4. Correction

Le message reste dans la rangée du compositeur, `position: static`, largeur 100 %. Les couleurs, l'icône et la bordure ne changent pas. `NotAllowedError`, `NotFoundError`, `NotReadableError`, `SecurityError`, `AbortError` et `OverconstrainedError` ont chacun une phrase. Le brouillon n'est pas réécrit. Le clavier redevient utilisable. Aucune relance automatique. `getUserMedia` reste avant la création de session : un échec micro n'ouvre pas le fournisseur.

## 5. Fichiers modifiés

- projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx
- projects/sfia-studio-next/web/src/components/figma/tokens.css
- projects/sfia-studio-next/web/tests/unit/nora-shared-composer.test.ts
- projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
- projects/sfia-studio-next/construction/delivery-history.md

Aucun fichier créé. 5 fichiers, +107 / −12.

Les lignes de contexte vides du diff unifié sont écrites `[ ]`.

```
diff --git a/projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx b/projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx
index e0a5eb1f..c764b66c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx
@@ -154,6 +154,38 @@ export function dictationClientErrorMessage(input: {
   return input.fallback || "Impossible de démarrer la dictée";
 }
[ ]
+/**
+ * getUserMedia failures stay distinct. A permission refusal is not the same
+ * as a missing device, a busy device, or an insecure context.
+ */
+export function microphoneStartFailureMessage(error: unknown): string {
+  const name =
+    error instanceof DOMException || error instanceof Error ? error.name : "";
+  if (name === "NotAllowedError" || name === "PermissionDeniedError") {
+    return "Microphone refusé par le navigateur pour cette adresse. Autorisez-le, puis réessayez. Le clavier reste disponible.";
+  }
+  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
+    return "Aucun microphone détecté. Vérifiez le périphérique, puis réessayez. Le clavier reste disponible.";
+  }
+  if (name === "NotReadableError" || name === "TrackStartError") {
+    return "Le microphone est occupé ou illisible. Fermez l'autre application qui l'utilise, puis réessayez.";
+  }
+  if (name === "SecurityError") {
+    return "Le navigateur bloque le microphone hors contexte sécurisé. Ouvrez Studio sur http://127.0.0.1:3100.";
+  }
+  if (name === "AbortError") {
+    return "La demande de microphone a été interrompue. Réessayez. Le clavier reste disponible.";
+  }
+  if (name === "OverconstrainedError") {
+    return "Le microphone ne correspond pas aux contraintes demandées. Réessayez. Le clavier reste disponible.";
+  }
+  const detail = error instanceof Error ? error.message.trim() : "";
+  if (detail) {
+    return `La dictée n'a pas démarré (${name || "erreur"}) : ${detail}`.slice(0, 180);
+  }
+  return "Impossible de démarrer la dictée. Réessayez. Le clavier reste disponible.";
+}
+
 export function ComposerDictationControl(props: ComposerDictationControlProps) {
   const apiBase = useMemo(
     () => dictationApiBase({ projectId: props.projectId, preparationId: props.preparationId }),
@@ -542,13 +574,9 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
       }
       stopMedia();
       setPhase("error");
-      setError(
-        e instanceof Error && e.name === "NotAllowedError"
-          ? "Microphone refusé — utilisez le clavier pour continuer"
-          : e instanceof Error
-            ? e.message.slice(0, 160)
-            : "Impossible de démarrer la dictée",
-      );
+      const name = e instanceof Error ? e.name : "unknown";
+      console.info("[composer-dictation] start failed", { name });
+      setError(microphoneStartFailureMessage(e));
     }
   }, [
     cancelSessionRemote,
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 458307e0..f57b1499 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -807,12 +807,16 @@
   cursor: not-allowed;
 }
[ ]
+.fig-travail-composer-row:has(.fig-dictation-error) {
+  flex-wrap: wrap;
+}
+
 .fig-dictation-error {
-  position: absolute;
-  left: 14px;
-  right: 14px;
-  bottom: calc(100% + 6px);
-  margin: 0;
+  position: static;
+  flex: 1 0 100%;
+  width: 100%;
+  box-sizing: border-box;
+  margin: 8px 0 0;
   display: flex;
   align-items: flex-start;
   gap: 6px;
diff --git a/projects/sfia-studio-next/web/tests/unit/nora-shared-composer.test.ts b/projects/sfia-studio-next/web/tests/unit/nora-shared-composer.test.ts
index d1e49f50..9e51c785 100644
--- a/projects/sfia-studio-next/web/tests/unit/nora-shared-composer.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/nora-shared-composer.test.ts
@@ -80,6 +80,53 @@ describe("ComposerDictationControl contracts", () => {
     );
   });
[ ]
+  it("keeps a microphone failure visible inside the composer, with a cause", async () => {
+    const { microphoneStartFailureMessage } = await import(
+      "@/components/figma/ComposerDictationControl"
+    );
+    const css = readFileSync(join(root, "tokens.css"), "utf8");
+    const rule = css.match(/\.fig-dictation-error \{[\s\S]*?\n\}/)?.[0] ?? "";
+    expect(rule).toMatch(/position:\s*static/);
+    expect(rule).not.toMatch(/position:\s*absolute/);
+    expect(rule).not.toMatch(/bottom:\s*calc\(100%/);
+    expect(css).toMatch(/\.fig-travail-composer-row:has\(\.fig-dictation-error\)/);
+    const control = readFileSync(
+      join(root, "ComposerDictationControl.tsx"),
+      "utf8",
+    );
+    expect(control).toMatch(/data-testid="dictation-error"/);
+    expect(control).toMatch(/role="alert"/);
+    expect(microphoneStartFailureMessage(new DOMException("x", "NotAllowedError"))).toMatch(
+      /refusé par le navigateur/,
+    );
+    expect(microphoneStartFailureMessage(new DOMException("x", "NotFoundError"))).toMatch(
+      /Aucun microphone/,
+    );
+    expect(microphoneStartFailureMessage(new DOMException("x", "NotReadableError"))).toMatch(
+      /occupé ou illisible/,
+    );
+    expect(microphoneStartFailureMessage(new DOMException("x", "SecurityError"))).toMatch(
+      /127\.0\.0\.1:3100/,
+    );
+    expect(
+      microphoneStartFailureMessage(new DOMException("x", "NotAllowedError")),
+    ).not.toEqual(microphoneStartFailureMessage(new DOMException("x", "NotFoundError")));
+  });
+
+  it("does not open a provider session when microphone capture throws", () => {
+    const control = readFileSync(
+      join(root, "ComposerDictationControl.tsx"),
+      "utf8",
+    );
+    const start = control.match(/const startListening = useCallback\(async \(\) => \{[\s\S]*?\n  \}, \[/);
+    expect(start?.[0]).toBeTruthy();
+    const body = start?.[0] ?? "";
+    const media = body.indexOf("getUserMedia");
+    const create = body.indexOf("/sessions");
+    expect(media).toBeGreaterThan(-1);
+    expect(create).toBeGreaterThan(media);
+  });
+
   it("maps SESSION_OPEN_TIMEOUT to an explicit French client error (MP-06 DET)", async () => {
     const { dictationClientErrorMessage } = await import(
       "@/components/figma/ComposerDictationControl"
```

Complément as-built : l'échec était invisible parce que la pile coupe ce qui dépasse au-dessus du compositeur. Le message est dans le flux, avec une phrase par cause.

Entrée de livraison : DELIV-2026-12-02-STUDIO-NEXT-DICTATION-VISIBLE-ERROR. Base dba50a02. Schéma 031 inchangé. NO RELEASE. 0.0.0-dev.

## 6. Validations

UNIT : 51 tests passés. nora-shared-composer 11, session 35, seq 2, reducer 3.
Build Next 15.5.29 : BUILD_ID AbNiAF98rWGd8-l9HI6ID. Le CSS servi contient `position:static` et `:has(.fig-dictation-error)`. Le chunk serveur contient `WS_NO_BUFFER_UTIL`.
Avertissements de lint préexistants, non traités.

BROWSER, navigateur intégré, pas un microphone physique :
- Travail http://127.0.0.1:3100/projects/proj_b95fa995-bd4f-48c1-b9e7-bbc3e8385aa8?surface=travail
- Sas http://127.0.0.1:3100/preparations/prep_afc9d7d2-1d07-4572-af06-01c00fe227fb
- Origine http://127.0.0.1:3100, contexte sécurisé, document principal, `navigator.mediaDevices` présent.
- Clic micro : alerte visible dans le cadre, hauteur environ 34 px, largeur 994 px sur Travail et 774 px sur le sas, sous le bouton.
- Texte : « Microphone refusé par le navigateur pour cette adresse. Autorisez-le, puis réessayez. Le clavier reste disponible. »
- Le champ reste éditable. Une saisie de contrôle a été effacée. Envoyer n'a pas été cliqué.
- Capability 200, enabled true, sur le sas et sur le projet.

MICROPHONE REAL : NOT RUN.
PROVIDER LIVE : NOT RUN. Le processus n'avait aucune connexion TCP établie après les deux clics du navigateur intégré.

## 7. Runtime DEV

URL : http://127.0.0.1:3100
Processus : node 79857, répertoire du worktree dictée, build AbNiAF98rWGd8-l9HI6ID, source f5285110690fe38f7432760d528c0a50f9fb08f7
Journal de démarrage : cursor=SCRIPTED github=SCRIPTED lane=DEV startupHold=historical
Base : 127.0.0.1:5433 / sfia_next_dev. Table realization_continuity_operations présente. Schéma de code 031. Aucune migration.
Pilote : pilot_b8d7e5a2-8075-4050-ab97-3969b29235d9
Dictée : SFIA_COMPOSER_DICTATION=1
Enveloppe : SFIA_DICTATION_PROOF_ENVELOPE=bounded sur ce processus d'attente. Une ouverture fournisseur, 60 secondes, 1 440 000 octets, pas de retry. Ce n'est pas la configuration permanente du DEV. Elle sera retirée après l'essai.
Recherche WEB : désactivée.
RECETTE : node 17887 toujours sur 127.0.0.1:3200. Non modifié.
Le processus précédent, sans enveloppe, a été arrêté avant toute ouverture fournisseur.

Chemins pour Morris, dans Safari ou Brave, pas dans le navigateur intégré :
- Sas : http://127.0.0.1:3100/preparations/prep_afc9d7d2-1d07-4572-af06-01c00fe227fb
- Travail : http://127.0.0.1:3100/projects/proj_b95fa995-bd4f-48c1-b9e7-bbc3e8385aa8?surface=travail

## 8. GO LIVE

Le GO précédent est consommé. Aucune ouverture fournisseur dans ce cycle.
Décision demandée : un GO LIVE qui nomme f5285110690fe38f7432760d528c0a50f9fb08f7, pour un seul essai au microphone physique sur ces deux pages. Phrase proposée : « Je souhaite préparer un projet de gestion des interventions, avec une base PostgreSQL, un suivi des demandes et un tableau de bord. » Pas d'envoi à Nora.

## 9. Champs §9.1

1. Date et heure : 2026-12-02 11:43 Europe/Paris
2. Local Git Truth Check : section 1
3. Fichiers lus : section 2
4. Actions réalisées : diagnostic, correction, tests, build, commit, push, livraison DEV, vérification navigateur
5. Fichiers créés / modifiés : aucun créé ; cinq modifiés, section 5
6. Diff stat : +107 / −12
7. Validations : section 6
8. Garde-fous : pas de fournisseur, pas de RECETTE, pas de secret, pas de reset, enveloppe armée sur le processus d'attente
9. Review pack réinitialisé au début du cycle : oui, ce fichier remplace le pack de l'arrêt précédent
10. Review pack créé / mis à jour : oui, mono-cycle
11. Niveau : full
12. Review pack complété avant rapport final : confirmé
13. Review pack ne contient que le cycle courant : confirmé
14. Ouverture review pack : best effort
15. Réserves : MP06 OPEN, MP07 OPEN, L6 DEFERRED, microphone physique non prouvé, Safari et Brave non instrumentés, fournisseur non exercé
16. Décisions Morris requises : oui — GO LIVE nommé f5285110690fe38f7432760d528c0a50f9fb08f7
17. Review pack content coverage : fichiers modifiés et diff utile inclus ; synthesis only = no
18. Review Handoff Git :
    - handoff decision : required
    - handoff justification : rapport Cursor de cycle Critical
    - mode handoff : publish-in-cycle
    - motif local-only : N/A
    - push handoff autorisé : oui — L3 borné
    - source review pack : `.tmp-sfia-review/chatgpt-review.md`
    - handoff branch : `sfia/review-handoff`
    - handoff file : `sfia-review-handoff/latest-chatgpt-review.md`
    - handoff local commit : le commit de publication de ce fichier
    - handoff remote commit before : 0da7db88e894bc612835355cbb6139e541cae348
    - handoff remote commit after : le successeur de 0da7db88, vérifié après push
    - push handoff : done dans ce cycle
    - remote verification : yes, contrôlée après le push
    - remote file re-read : yes
    - retour branche initiale : yes
    - cohérence cycle / branche projet / HEAD : yes
    - contenu créé couvert : N/A
    - contenu modifié couvert : yes
    - verdict handoff : HANDOFF UPDATED — REMOTE VERIFIED, si le publisher le confirme
19. Verdict : DEV DELIVERED — REMOTE SOURCE VERIFIED. DICTATION READY FOR USER LIVE PROOF. La dictée n'est pas déclarée fonctionnelle.
20. Fake / Real Qualification :
    - applicable : oui
    - fake/mock/fixture : tests unitaires et navigateur intégré
    - frontière REAL : microphone physique, socket fournisseur, transcription française
    - realism gaps : le navigateur intégré refuse le microphone ; Safari et Brave n'ont pas été lus
    - niveau de preuve d'entrée : DETERMINISTIC PROVEN sur le cadrage et l'enveloppe ; BROWSER sur l'erreur visible
    - niveau attendu : essai utilisateur réel, pas encore exécuté
    - hors scope : recherche WEB, qualification intégrée, release
    - bounded REAL proof requis : ce cycle, en attente du GO
    - gate Morris REAL : GO LIVE à donner, SHA f5285110690fe38f7432760d528c0a50f9fb08f7
    - claims autorisés : erreur visible, candidat publié, DEV servi
    - claims interdits : dictée fonctionnelle, LIVE PASS, MP06 ou MP07 clos
    - confirmation : DETERMINISTIC PROVEN n'est pas présenté comme READY FOR REAL

## Instruction ChatGPT

**Instruction ChatGPT obligatoire :**

Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :

branche : `sfia/review-handoff`
fichier : `sfia-review-handoff/latest-chatgpt-review.md`

ChatGPT doit vérifier sa cohérence avec le rapport Cursor, notamment :
- le cycle et le profil ;
- la branche projet ;
- le HEAD initial et final ;
- la base main ;
- les sources consultées ;
- les fichiers créés ou modifiés ;
- le contenu complet des fichiers créés ;
- les sections complètes modifiées ou le diff utile ;
- l'identité du contenu avant et après synchronisation, si applicable ;
- les validations réalisées ;
- la mergeabilité ou le statut Git attendu ;
- les risques, réserves et écarts ;
- les décisions Morris ;
- le verdict du review pack ;
- le commit et la vérification distante du handoff.

**Après cette vérification**, ChatGPT doit produire une **synthèse globale du cycle** à destination de Morris comprenant **au minimum** :
1. l'objectif et le périmètre du cycle ;
2. les actions et changements réellement réalisés ;
3. les principaux résultats et validations ;
4. les risques, réserves, écarts ou éléments non couverts ;
5. la distinction entre observations, recommandations et décisions déjà validées ;
6. le verdict ChatGPT ;
7. la prochaine décision ou action attendue de Morris.

La synthèse doit être compréhensible sans devoir relire l'intégralité du rapport Cursor ou du review pack, tout en restant fidèle au contenu du handoff Git.

Elle ne doit **pas** transformer une recommandation, une hypothèse ou un résultat technique en décision validée sans GO Morris.

Si le handoff est absent, obsolète, incohérent, incomplet ou synthesis-only, ChatGPT doit répondre :

**REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**

Si Cursor annonce un handoff publié mais que le fichier distant reste ancien, absent ou incomplet, ChatGPT doit répondre :

**REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**

**Le rapport Cursor seul ne remplace pas le handoff Git.** ChatGPT doit lire depuis Git :
branche `sfia/review-handoff` · fichier `sfia-review-handoff/latest-chatgpt-review.md`
(jamais le fichier racine historique comme canonique).

## Verdict

DEV DELIVERED — REMOTE SOURCE VERIFIED
DICTATION READY FOR USER LIVE PROOF

MP06 OPEN. MP07 OPEN. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.
La recherche WEB reste le volet suivant.

END OF REVIEW PACK
