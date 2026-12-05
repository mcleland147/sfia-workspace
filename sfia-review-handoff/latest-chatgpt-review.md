# Review Pack — rétention liée au référent vérifié

Date : 05/12/2026. GO Morris : raccordement de RETAIN_TRAJECTORY au référent vérifié.

## 1. Verdict

RETAIN_TRAJECTORY — VERIFIED REFERENT BOUND TO OWNER EFFECT — DECISION AND ANCHOR CONSISTENCY VERIFIED — TARGETED NON-REGRESSION PASS — DEV DELIVERED — FULL SOURCE PUBLISHED — READY FOR CHATGPT REVIEW AND MORRIS DEV TEST — WITH RESERVES.

La réception DEV n'est pas prononcée. Aucune garantie sémantique générale. E01/E02 restent acceptés. N04 n'est pas qualifié en LIVE.

## 2. Qualification SFIA

mcleland147/sfia-workspace, projects/sfia-studio-next. SEF v0.2. SFIA v2.6, cycle 8, CRITICAL, INC/CAPA. CKC method-candidate aa574926, sans autorité d'exécution. R5 IN PROGRESS. ML5 OPEN.

## 3. Git Truth Check

Worktree /Users/morris/Projects/sfia-wt-next-structured-output-20261205. Branche fix/next-structured-output-isolation, inchangée. HEAD de départ c2c7a9fe70d17c2ebb543918eeb4ca12d3cfe8f0, parent 1e103cc3. Arbres de départ conformes. Working tree propre. Aucun rebase, reset, force push.

Candidat : f85b3391d0f793d39baf4fd44796a004663d68e2. Parent c2c7a9fe70d17c2ebb543918eeb4ca12d3cfe8f0. Remote égal. Arbre dépôt aef7173e279905be06543ea25e558d2178bb571b. Arbre Next 5b291e4d40dfc1945e888d1b9dc13bc01467fc91. Arbre web 3df3b2f4dd6c1b71c4a8e8bbf6224d23922e7374. Arbre web/src 7ce0810eacf11133565da70259f6ed8f94b95327.

Commit : https://github.com/mcleland147/sfia-workspace/commit/f85b3391d0f793d39baf4fd44796a004663d68e2
Branche : https://github.com/mcleland147/sfia-workspace/tree/fix/next-structured-output-isolation

Diff depuis c2c7a9fe : 9 fichiers, +468 / −20. Main reste c767ec60. Aucune PR, aucun merge.

## 4. Sources

Code de classifyCommand, fromClearIntent et mutateCommand RETAIN_TRAJECTORY. conversation-authority. Handoff 3bfa358b. Roadmap candidate. Aucune règle normative modifiée.

## 5. Cause

Le référent était résolu et écrit dans human_expression_anchor. fromClearIntent forçait trajectoryRevisionId à null pour USER_MESSAGE. mutateCommand, sans identifiant et sans orientation, prenait la trajectoire PROPOSED au revisionNumber le plus élevé. La décision pouvait désigner A pendant que l'effet retenait B.

Ce constat vient de la lecture du code. Le test PostgreSQL a été écrit sur le correctif. Il n'y a pas eu d'exécution de la fixture sur le binaire c2c7a9fe avant la modification.

## 6. Correctif

Dans la même transaction que l'admission, classifyCommand place l'identifiant de trajectoire vérifié sur la commande, puis reconstruit sourceActionKey. Cette valeur ne vient pas du body HTTP. Un trajectoryRevisionId client reste refusé par clientSensitive.

Si aucun référent n'est fourni, la cible est l'unique trajectoire PROPOSED. Zéro ou plusieurs : refus, sans choisir la plus récente. Ce contrôle vaut pour toute rétention conversationnelle, pas seulement pour un fragment de moins de 12 caractères.

Un référent qui n'est pas une trajectoire est refusé. À la mutation, la ligne est relue : elle doit encore être PROPOSED. L'orientation et le forecast copiés sont ceux de cette ligne. Une orientation explicite sans identifiant de proposition reste le contrat de réorientation, distinct d'une rétention de proposition.

## 7. Cohérence

HumanDecision.kind = RETAIN_TRAJECTORY. objectRef = trajectoire source vérifiée. anchor.referentId et referentVersion = la même source et son état PROPOSED@revisionNumber. La nouvelle révision RETAINED porte decisionId, l'orientation et le forecast de cette source. Les autres propositions passent à SUPERSEDED. Aucun cycle n'est ouvert. Le rejeu de la même clé est ALREADY_APPLIED, sans seconde décision ni seconde révision RETAINED.

## 8. Preuve PostgreSQL

Test « retains the verified older trajectory, not the newer proposal », base sfia_next_e2e.

- A : orientation « Trajectoire A, la première proposée », forecast « Étape propre à A », cycle CADRAGE, certitude QUALIFIED.
- B : orientation « Trajectoire B, la plus récente », forecast « Étape propre à B », cycle DELIVERY, certitude ENVISIONED. B a le revisionNumber supérieur.
- Message : « Je retiens la première trajectoire. »
- Qualification RETAIN_TRAJECTORY, fragment authentique, referentId = A, version PROPOSED@revision de A.
- Parcours : message persisté, postUserMessageAndNora, commande propriétaire.

Résultat constaté par les assertions, toutes passées :

- une décision RETAIN_TRAJECTORY ;
- objectRef = identifiant de A ;
- anchor.referentId = A ;
- anchor.referentVersion = PROPOSED@revisionNumber de A ;
- anchor.referentKind = trajectory ;
- une seule révision RETAINED, liée à cette décision ;
- son orientation est celle de A ;
- son forecast contient « Étape propre à A » et pas « Étape propre à B » ;
- B est SUPERSEDED ;
- aucun cycle ;
- rejeu de la clé conversationnelle : ALREADY_APPLIED ;
- une seule décision de rétention et une seule révision RETAINED après rejeu ;
- une tentative ultérieure sur B, déjà plus proposée, est REJECTED et ne crée pas de seconde décision.

## 9. Refus

- Deux PROPOSED sans référent : REJECTED, motif plusieurs objets, deux propositions encore PROPOSED, aucune décision de rétention.
- Aucune proposition : REJECTED, aucune décision.
- Une seule proposition et « Oui. » : RETAINED avec l'orientation de cette proposition, ancrage sur son identifiant.
- Référent d'un autre projet : REJECTED, motif autre projet.
- Référent de type décision : REJECTED, motif « n'en est pas une », aucune révision RETAINED.
- trajectoryRevisionId envoyé dans le body USER_MESSAGE : REJECTED, motif trajectoryRevisionId.

## 10. Non-régression

human-act-sensitive-referent : 10 tests pass. human-act-admission : 14 pass. e2-unified-intent-conduction : 4 pass. tsc : 39 erreurs historiques, aucune nouvelle dans src. Build Next réussi. Les gates de levée, le réétiquetage et l'isolation documentaire ne sont pas modifiés. PROPOSE_TRAJECTORY ne retient rien. Aucune tentative d'effet externe n'est ouverte par cette rétention.

## 11. Fichiers

9 fichiers modifiés. Aucune création. Aucune migration, aucune table. Diff utile : service.ts +58/−, conversation-authority.ts commentaire, test +400.

## 12. Documentation

Notes factuelles en tête de roadmap, delivery-history, conducteur, contrat du journal, registre ML5 et dossier de qualification. Aucun contrat normatif modifié.

## 13. Manifeste DEV

URL http://127.0.0.1:3100. PID 96686. Build CASKin0iYlMSsqw5Mmxw9. SHA f85b3391d0f793d39baf4fd44796a004663d68e2. Login HTTP 200. Version technique 0.0.0-dev. Version produit NOT AVAILABLE. Release N/A. Schéma 032, aucune migration de ce complément. PostgreSQL 127.0.0.1:5433 / sfia_next_dev. Documents forcés sur /Users/morris/.config/sfia-studio-next/dev/documents. Le fichier d'environnement hérité pointe encore les documents RECETTE ; le lancement les remplace. Classification PATCH.

## 14. Rollback et RECETTE

Rollback du build précédent : /tmp/sfia-dev-rollback-c2c7a9fe-next, BUILD_ID g87dTNALXXPRJaXmwNkyg. RECETTE PID 19349, port 3200, login 200. Aucune copie entre lanes. Aucune migration.

## 15. Publication

Push c2c7a9fe..f85b3391 sur fix/next-structured-output-isolation. Working tree propre. Le build servi est compilé après ce commit.

## 16. Réserves

La fixture ne montre pas que Nora choisira le bon référent en conversation naturelle. Elle montre que, lorsque le référent est A, l'effet durable est A. E01/E02 inchangés. Le geste explicite de réorientation, sans identifiant de proposition mais avec une orientation, reste un autre contrat. Les 39 erreurs TypeScript historiques restent. Aucun LIVE.

## 17. Fake / Real

Qualification injectée. PostgreSQL sfia_next_e2e. Aucun appel fournisseur. Aucune exécution Cursor.

## 18. Garde-fous

Pas de nouvelle architecture, pas de migration, pas de lexique, pas de second modèle, pas de gate D7/D9 retiré, RECETTE intacte, pas de main, pas de PR.

## 19. Statuts

N01 ACCEPTED WITH MINOR RESERVES. N02 ACCEPTED WITH RESERVES. N03 ACCEPTED WITH RESERVES. N04-01 BLOCKED PENDING RECEPTION. N04-02 EXERCÉ — NON QUALIFIÉ. N04-03 NOT RUN. N04-04 NOT RUN. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED. STOP avant réception DEV Morris.

## 20. Instruction ChatGPT

Lire le commit f85b3391, le diff depuis c2c7a9fe, et ce handoff en entier. Vérifier que RETAIN_TRAJECTORY consomme la trajectoire vérifiée, que le repli vers la plus récente a disparu, et que le test principal n'est pas un RECORD_DECISION. Proposer une réception dans Equipéo ou un blocage motivé. Aucun mandat RECETTE, aucune PR, aucun merge.

## Annexe — classifyCommand, référent vers commande

```ts
759|    let expressionAnchor: string | null = null;
760|    let verifiedTrajectoryId: string | null = null;
761|    if (humanActRequired(matched.operation)) {
762|      if (
763|        (matched.operation === "RECORD_DECISION" || matched.operation === "REVISE_DECISION") &&
764|        (matched.statement ?? "").trim().length > 500
765|      ) {
766|        return {
767|          ok: false,
768|          reasonCode: "INVALID",
769|          reason: "Énoncé de décision trop long pour être enregistré sans le tronquer.",
770|          sourceActionKey: "REJECT|INVALID|statement-unbounded",
771|        };
772|      }
773|      const fragments = humanActFragmentTexts(matched.humanAct);
774|      const shortFragment = fragments.some((text) => text.length < 12);
775|      const declaresReferent = humanActDeclaresReferent(matched.humanAct);
776|      const retainConversation = matched.operation === "RETAIN_TRAJECTORY";
777|      let verifiedReferent: { id: string; version: string; kind: string } | null = null;
778|      if (declaresReferent || shortFragment || retainConversation) {
779|        let referentId = matched.humanAct?.referentId ?? null;
780|        const ownerTargetId =
781|          matched.operation === "REVISE_DECISION" ? (decisionId ?? null) : null;
782|        if (!referentId?.trim() && !ownerTargetId && (shortFragment || retainConversation)) {
783|          if (matched.operation === "RECORD_DECISION" || retainConversation) {
784|            const unique = await resolveUniqueProposedTrajectory(tx, input.projectId);
785|            if (!unique.ok) {
786|              return {
787|                ok: false,
788|                reasonCode: "AMBIGUOUS",
789|                reason: unique.clarification,
790|                sourceActionKey: `REJECT|HUMAN_ACT|${unique.reasonCode}`,
791|              };
792|            }
793|            referentId = unique.referent.id;
794|          }
795|        }
796|        const resolved = await resolvePresentedReferent(tx, input.projectId, {
797|          referentId,
798|          referentVersion: matched.humanAct?.referentVersion,
799|          ownerTargetId,
800|        });
801|        if (!resolved.ok) {
802|          return {
803|            ok: false,
804|            reasonCode: "AMBIGUOUS",
805|            reason: resolved.clarification,
806|            sourceActionKey: `REJECT|HUMAN_ACT|${resolved.reasonCode}`,
807|          };
808|        }
809|        if (retainConversation && resolved.referent.kind !== "trajectory") {
810|          return {
811|            ok: false,
812|            reasonCode: "AMBIGUOUS",
813|            reason:
814|              "La rétention vise une trajectoire. L'objet indiqué n'en est pas une. Aucune trajectoire n'a été retenue.",
815|            sourceActionKey: "REJECT|HUMAN_ACT|HUMAN_ACT_REFERENT_KIND",
816|          };
817|        }
818|        verifiedReferent = resolved.referent;
819|        if (resolved.referent.kind === "trajectory") verifiedTrajectoryId = resolved.referent.id;
820|      }
821|      const admission = assessHumanAct({
822|        operation: matched.operation,
823|        humanAct: matched.humanAct,
824|        persistedMessage: message.content,
825|        messageId: message.id,
826|        intentId: matched.intentId,
827|        currentReferentVersion: verifiedReferent?.version ?? null,
828|        verifiedReferent,
829|      });
830|      if (!admission.ok) {
831|        return {
832|          ok: false,
833|          reasonCode: "AMBIGUOUS",
834|          reason: admission.clarification,
835|          sourceActionKey: `REJECT|HUMAN_ACT|${admission.reasonCode}`,
836|        };
837|      }
838|      expressionAnchor = admission.anchorJson;
839|    }
840|    const classified = fromClearIntent(sourceKind, sourceRef, qualified, {
841|      clientCommandKey: body.clientCommandKey,
842|      expectedRevision: body.expectedRevision,
843|      sourceKind: "USER_MESSAGE",
844|      sourceRef,
845|      utterance: utterance || message.content,
846|      actInstanceId: serverActInstanceId,
847|      operation: matched.operation,
848|      cycleType: matched.cycleType,
849|      toCycleType: matched.toCycleType,
850|      methodRef: matched.methodRef,
851|      methodVersion: matched.methodVersion,
852|      decisionId,
853|      objectRef: matched.objectRef,
854|      statement: matched.statement,
855|      objective: matched.objective,
856|      restrictionId,
857|      semanticIntentId: matched.intentId,
858|      semanticSchemaVersion: matched.schemaVersion,
859|      expressionAnchor,
860|    });
861|    if (classified.ok && verifiedTrajectoryId) {
862|      classified.command.trajectoryRevisionId = verifiedTrajectoryId;
863|      classified.command.objectRef = verifiedTrajectoryId;
864|      classified.command.sourceActionKey = buildSourceActionKey(classified.command);
865|    }
866|    return classified;
867|  }
868|
869|  if (sourceKind === "EXPLICIT_INTERACTION" && sourceRef) {
870|    const relabeled = await loadUserMessage(tx, input.projectId, input.pilotId, sourceRef);
871|    if (relabeled && userMessageAuthorizes(relabeled, input.projectId, input.pilotId)) {
872|      return {
873|        ok: false,
874|        reasonCode: "SOURCE",
875|        reason: "Un message du Pilote ne peut pas être réétiqueté comme une interaction explicite.",
876|        sourceActionKey: "REJECT|SOURCE|relabel",
877|      };
878|    }
879|  }
880|
```

## Annexe — mutateCommand RETAIN_TRAJECTORY

```ts
1025|    };
1026|  }
1027|
1028|  if (command.operation === "RETAIN_TRAJECTORY") {
1029|    let orientation = command.orientation;
1030|    let retainTargetId = command.trajectoryRevisionId;
1031|    let retainedForecast: unknown = null;
1032|    if (retainTargetId) {
1033|      const prior = (
1034|        await tx
1035|          .select()
1036|          .from(trajectoryRevisions)
1037|          .where(and(eq(trajectoryRevisions.id, retainTargetId), eq(trajectoryRevisions.projectId, projectId)))
1038|          .limit(1)
1039|      )[0];
1040|      if (!prior) return rejected("INVALID_TARGET", "Trajectoire introuvable dans ce projet");
1041|      if (prior.status !== "PROPOSED") {
1042|        return rejected(
1043|          "INVALID_TARGET",
1044|          "La trajectoire choisie n'est plus proposée. Aucune rétention n'a été enregistrée.",
1045|        );
1046|      }
1047|      orientation = prior.orientation;
1048|      retainedForecast = prior.forecastJson ?? null;
1049|    } else if (!orientation.trim()) {
1050|      const unique = await resolveUniqueProposedTrajectory(tx, projectId);
1051|      if (!unique.ok) {
1052|        return rejected("AMBIGUOUS", unique.clarification);
1053|      }
1054|      const prior = (
1055|        await tx
1056|          .select()
1057|          .from(trajectoryRevisions)
1058|          .where(
1059|            and(
1060|              eq(trajectoryRevisions.id, unique.referent.id),
1061|              eq(trajectoryRevisions.projectId, projectId),
1062|            ),
1063|          )
1064|          .limit(1)
1065|      )[0];
1066|      if (!prior || prior.status !== "PROPOSED") {
1067|        return rejected(
1068|          "INVALID_TARGET",
1069|          "La trajectoire choisie n'est plus proposée. Aucune rétention n'a été enregistrée.",
1070|        );
1071|      }
1072|      retainTargetId = prior.id;
1073|      orientation = prior.orientation;
1074|      retainedForecast = prior.forecastJson ?? null;
1075|    }
1076|    if (!orientation.trim()) return rejected("INVALID", "Orientation requise");
1077|    const decisionId = await insertHumanDecision(tx, {
1078|      projectId,
1079|      pilotId,
1080|      sourceKind: command.sourceKind,
1081|      sourceRef: command.sourceRef,
1082|      expressionAnchor: command.expressionAnchor,
1083|      kind: "RETAIN_TRAJECTORY",
1084|      objectRef: retainTargetId ?? "",
1085|      statement: command.statement || orientation,
1086|    });
1087|    await tx
1088|      .update(trajectoryRevisions)
1089|      .set({ status: "SUPERSEDED" })
1090|      .where(and(eq(trajectoryRevisions.projectId, projectId), eq(trajectoryRevisions.status, "RETAINED")));
1091|    // E1-REL-05 R-E1-RETAIN-VIS — supersede PROPOSED source(s) so they do not remain concurrent.
1092|    await tx
1093|      .update(trajectoryRevisions)
1094|      .set({ status: "SUPERSEDED" })
1095|      .where(
1096|        and(
1097|          eq(trajectoryRevisions.projectId, projectId),
1098|          eq(trajectoryRevisions.status, "PROPOSED"),
1099|        ),
1100|      );
1101|    const id = newId("trj");
1102|    await tx.insert(trajectoryRevisions).values({
1103|      id,
1104|      projectId,
1105|      revisionNumber: await nextTrajectoryNumber(tx, projectId),
```
