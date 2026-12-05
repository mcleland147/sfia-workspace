# Review Pack Light — restitution, provenance et navigation

Date : 05/12/2026, 10:50 CET.
Cycle 08. Un complément sur `fix/next-knowledge-semantic-consistency`.
Verdict : DEV DELIVERED WITH RESERVES — READY FOR MORRIS TEST.
DEV-02 reste PARTIAL. N03 reste BLOCKED. Aucune réception Morris. Aucune RECETTE.

## Git

Parent `c572680cc220ba1a8d8aa16ea720be0650aea51f`.
HEAD `8381029883d8db4973434b32eb27ca1a71ff5426`.
Message : `fix(next): separate knowledge results and keep journal focus`.
Arbre dépôt `ec0e0d192787e26eb81cd3941c416eda287d5161`.
Arbre web `c6b527c9dbd5facc91b5baeb4689c2de1435d7d6`.
Arbre web/src `26838739334e1b63c269c2b3f2717f84db0b96ce`.
Remote vérifié sur la même branche.
https://github.com/mcleland147/sfia-workspace/tree/8381029883d8db4973434b32eb27ca1a71ff5426/projects/sfia-studio-next

Diagnostic source : handoff `326ddd440a3de4709540a08855b8f70c657abb74`.

## Corrections

La conduite garde le résultat agrégé de l'intention. Une relation refusée laisse donc l'intention partielle pour les dépendances. La phrase montrée au Pilote suit l'effet propriétaire : une synthèse `AVAILABLE` est restituée en succès, la relation refusée est une ligne distincte.

Un `project_id` nul n'est plus un projet étranger. Il est rattaché seulement si la préparation est déjà liée au projet du tour. Sinon le motif est `RELATION_PROJECT_UNATTACHED`. Un autre `project_id` reste `RELATION_FOREIGN_PROJECT`. Deux sujets différents restent `RELATION_SUBJECT_MISMATCH`. Aucune relation inter-sujets. Aucune écriture du `project_id` historique.

Une révision n'est une source de résolution que si sa provenance est positivement `pilot`, `pilot_fact`, ou un message `msg_*` du Pilote. L'absence, le JSON illisible et une forme inconnue donnent `RELATION_RESOLUTION_SOURCE_UNKNOWN`. Une production Nora reste refusée.

`nextForceStick` ne fait défiler vers le bas que si le jeton augmente après le montage. Un envoi antérieur ne se rejoue pas. L'envoi efface aussi le focus de message. Aucun nouveau hook.

## Fichier créé

`web/tests/unit/use-nora-thread-scroll.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { nextForceStick } from "@/hooks/useNoraThreadScroll";

describe("journal message focus versus an earlier send", () => {
  it("does not replay a token that is already set when Travail mounts", () => {
    expect(nextForceStick(null, 2)).toEqual({ applied: 2, scroll: false });
  });

  it("follows a send that happens after the thread is mounted", () => {
    expect(nextForceStick(2, 3)).toEqual({ applied: 3, scroll: true });
  });

  it("ignores a token that does not increase", () => {
    expect(nextForceStick(3, 3)).toEqual({ applied: 3, scroll: false });
  });
});
```

## Fichiers modifiés

- `knowledge-relations.ts` : `knowledgeRelationAttachmentRefusal` et `classifyRevisionProvenance`. Le contrôle est refait sous le verrou déjà présent.
- `service.ts` : la ligne de sujet, d'acquis ou de point ouvert reprend le statut de cette ligne, pas le refus de la relation.
- `knowledge-effect-restitution.ts` : phrases pour sujets différents, autre projet, rattachement non établi, provenance inconnue.
- `activity-labels.ts` : un groupe Production qui contient à la fois un succès et un échec est limité, l'échec reste dans la liste.
- `useNoraThreadScroll.ts` : `nextForceStick`.
- `page.tsx` : l'envoi efface `focusMessageId`.
- Tests de restitution, de rattachement et de provenance inconnue.
- Documents de suivi du lot : roadmap, delivery-history, conducteur, contrat technique du Journal, as-built, suivi, registre ML5, registre UX.

## Tests

43 tests PASS : restitution, rattachement, jeton de scroll, libellés d'activité, cycle de vie PostgreSQL dont la provenance inconnue, conduite, cohérence sémantique, admission D4/D7.

Non exécutés : navigateur authentifié, suite Journal D4 des révisions de points ouverts, C4/C5. Le résolveur des points ouverts n'a pas été modifié. Aucune capture.

## DEV

URL http://127.0.0.1:3100
PID 34109
Build `lES-9GAY23NbNuye9uBQm`
cwd : web du candidat `83810298`
PostgreSQL 5433 / `sfia_next_dev`, schéma 031, version `0.0.0-dev`
Login 200
Rollback local du build `8P6Gx1WBTmLxo4F7l71dn`

RECETTE inchangée : PID 33403, build `XMT3gYy4lti5CIgYu3bWO`, login 200.

Equipéo et Procura n'ont pas été modifiés par ce lot.

## Réserves

Le navigateur n'a pas été réouvert : la session précédente n'était plus autorisée. Morris vérifie le message exact après un envoi, et la phrase du tour qui distingue la contradiction enregistrée de celle refusée parce que les sujets diffèrent.

DEV-02 n'est pas reçu. N03 reste BLOCKED.
