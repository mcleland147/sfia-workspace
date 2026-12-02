# Review Pack FULL — simplification de la recherche WEB

Date : 2 décembre 2026, 18:12 Europe/Paris.
Cycle 8 — Delivery / implémentation. Profil Critical. Typologie EVOL.
Versioning NO RELEASE. 0.0.0-dev. STABLE NOT AVAILABLE.
Branche projet : fix/next-public-web-search.
HEAD initial : 6e4e2d785675726076befb92de2b481239943bd1.
Arbre initial : f1900fb7fab212e3d0028e22383e2a0ca8b5fd80.
HEAD final : 188fd1182ddc8671e47de08aab41810da166b17a.
Arbre final : 7d65d4ff9bcbb0fc7284b75e0b3217e57f2ee725.
Base main : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548. Ancêtre confirmé.
Dictée : 3fe150b7a359cc23383809705e520a35b056f24b. Ancêtre confirmé. Non réécrite.
Parent handoff attendu : f4fe17c59d54627d6d9498d1257b0873eb96147b.
Ce pack ne contient pas le SHA du handoff qu'il va créer.

## 1. Git Truth

Remote origin : https://github.com/mcleland147/sfia-workspace.git.
Branche distante alignée : origin/fix/next-public-web-search = 188fd1182ddc8671e47de08aab41810da166b17a.
Statut : propre, hors `.tmp-sfia-review/` non suivi.
Aucun reset, rebase, clean destructif, force push, PR ou modification de main.
Autres worktrees non touchés. RECETTE non touchée.
Identité du commit : mcleland147 / m.cleland@live.fr, posée pour la commande seulement. git config inchangé.

Commit de ce cycle :

- 188fd1182ddc8671e47de08aab41810da166b17a — fix(next): let Nora search the public web without a catalog. 20 fichiers, +170/−3681.

## 2. Décision Morris

Nora effectue librement les recherches WEB utiles à la demande du Pilote.
Aucune autorisation utilisateur pour une recherche publique ordinaire.
Seule contrainte métier : ne pas transmettre de données confidentielles ou sensibles au moteur de recherche.
Cet arbitrage remplace les exigences antérieures d'admission WEB.

## 3. Mécanismes retirés

Supprimés du fonctionnement produit, sans catalogue ni registre de remplacement :

- DEFAULT_DEV_CATALOG et les catalogues de requêtes publiques exactes ;
- les correspondances par mots-clés ;
- publicTopicRef comme précondition de recherche ;
- les autorisations exactes systématiques ;
- les propositions en attente de confirmation ;
- AUTHORIZE_PUBLIC_QUERY et « Autoriser la recherche publique exacte » ;
- la création d'une HumanDecision pour une recherche publique ordinaire ;
- le plafond de tours du worker réservé à une campagne (maxTurns 2) ;
- la réserve de slots HTTP RESTITUTION_CAPACITY_RESERVED sur la recherche nominale.

Fichiers supprimés :

- projects/sfia-studio-next/web/src/domains/conversation/web-search-authorize.ts
- projects/sfia-studio-next/web/src/domains/conversation/web-public-query-authority.ts
- projects/sfia-studio-next/web/tests/unit/ml5-web-search-authorize.test.ts
- projects/sfia-studio-next/web/tests/unit/ml5-web-query-authority.test.ts
- projects/sfia-studio-next/web/tests/unit/ml5-t1-web-admission.test.ts
- projects/sfia-studio-next/web/tests/unit/ml5-c24-web-registry-usage.test.ts
- projects/sfia-studio-next/web/tests/integration/ml5-web-query-authority.pg.test.ts

public-web-registry.ts ne conserve que l'extraction des URL https fournies par le Pilote.
Les décisions humaines déjà enregistrées ne sont pas effacées.
Les champs historiques de checkpoint restent lisibles et ne sont plus alimentés.
Le moteur d'enveloppe de campagne partagé n'est pas supprimé. Le DEV nominal ne pose ni SFIA_G_WEB_PUBLIC ni SFIA_LIVE_CAMPAIGN_ID.

## 4. Fonctionnement final

Nora choisit la requête, les sources, l'approfondissement et le moment de restituer.
L'outil public_web_search n'a plus qu'un paramètre, query, de 3 à 280 caractères.
Le serveur admet la requête par assainissement, puis l'envoie seule au worker query-only déjà en place.
Le worker isolé tourne avec maxTurns 6, plafond technique du fournisseur local, sans quota de campagne.
La lecture de page, ALREADY_OBSERVED, les citations, le journal, les extraits bornés à 360 caractères, la restitution et la comptabilité d'usage restent.
Le budget d'appels partagé avec les autres outils du segment reste. Ce n'est pas un quota de campagne WEB.
Une frontière technique de segment ne déclare plus l'investigation SUFFICIENT. Le texte redevient : poursuivre l'investigation avec un nouveau segment. La disposition reste CONTINUE. La restitution après interruption vide est conservée.

Admission, public-web-search-frontier.ts :

```
export function admitOrdinaryPublicQuery(
  raw: string | null | undefined,
  privateMarkers: string[] = [],
):
  | { ok: true; query: string; redactions: string[] }
  | { ok: false; reason: string; redactions: string[] } {
  const sanitized = sanitizePublicWebQuery(raw ?? "");
  if (!sanitized.ok) {
    return {
      ok: false,
      reason: sanitized.blockedReason ?? "SANITIZE_BLOCKED",
      redactions: sanitized.redactions,
    };
  }
  const leaked = privateMarkers.find(
    (marker) =>
      marker.trim().length >= 4 &&
      sanitized.query.toLowerCase().includes(marker.trim().toLowerCase()),
  );
  if (leaked) {
    return {
      ok: false,
      reason: "PRIVATE_MARKER_IN_QUERY",
      redactions: ["PRIVATE_LEAK_BLOCKED"],
    };
  }
  return { ok: true, query: sanitized.query, redactions: sanitized.redactions };
}
```

Outil :

```
name: "public_web_search"
parameters: { query: string min 3 max 280 }
execute: executePublicWebSearch({ query, privateContextMarkers, finops })
```

## 5. Confidentialité

Le contexte privé du projet n'est pas le message utilisateur du worker.
Seule la requête assainie sort. Provenance journalisée : PUBLIC_QUERY.
sanitizePublicWebQuery refuse secrets, identifiants internes, chemins, jetons et formulations confidentielles.
Un marqueur privé encore présent dans la requête assainie refuse l'émission : PRIVATE_MARKER_IN_QUERY.
Si la donnée confidentielle ne peut pas être retirée, la recherche n'est pas émise.
Un filtre lexical n'est pas une garantie absolue.
Aucune confirmation humaine pour une recherche publique ordinaire.
D4, D6, D7, Git et Cursor ne sont pas assouplis.
Les pages WEB restent des informations, jamais des instructions exécutables.

## 6. Diff utile

20 fichiers, +170/−3681, entre 6e4e2d78 et 188fd118.

Modifiés :

- public-web-search-frontier.ts — admission ordinaire, outil à un paramètre, worker sans plafond de campagne, provenance PUBLIC_QUERY.
- public-web-registry.ts — extraction d'URL seulement.
- run-nora-cognitive-turn.ts — plus de liaison D6 ni de catalogue.
- nora-adapter.ts — instructions sans autorisation ; frontière de segment sans SUFFICIENT forcé.
- investigation-state.ts — commentaire du champ historique.
- tests unitaires de frontière et de résidu ABCD.
- documents fonctionnel, technique, contrat d'acceptation, dossier de préparation et historique de livraison. Les preuves de campagnes restent historiques et ne sont plus la règle produit.

## 7. Tests et limites

Fournisseur substitué, payload sortant vérifié. 4 fichiers, 32 tests, PASS.

Requêtes émises telles qu'écrites :

- dates de fin de support de PostgreSQL ;
- outils du SDK OpenAI ;
- solutions publiques de gestion d'interventions terrain ;
- calendrier des marées de Saint-Malo, sujet absent de l'ancien catalogue.

Refus vérifiés : formulation confidentielle ; marqueur privé « Client Fictif Nord » ; secrets, chemins et SSRF déjà couverts.
La dictée (réducteur) passe. Aucune régression de conduite documentaire n'a été réintroduite par un SUFFICIENT forcé.
La réception LIVE de la forme simplifiée est laissée à Morris, dans le DEV normal, sans nouvelle campagne.

## 8. Runtime

DEV http://127.0.0.1:3100.
node 76021. Build CVgzVgK2EOFSRQt35T0CS.
Source Git 188fd1182ddc8671e47de08aab41810da166b17a.
next start -p 3100 -H 127.0.0.1. Next.js 15.5.29. Version 0.0.0-dev.
Boot : web=1 live=1 isolation=0 g=unset campaign=unset cursor=SCRIPTED github=SCRIPTED lane=DEV.
SFIA_EFFECTIVE_MODE cursor=SCRIPTED github=SCRIPTED lane=DEV startupHold=historical.
Base sfia_next_dev, PostgreSQL 5433, schéma 031. Aucun fichier de campagne.
Page Travail rechargée : titre « Conversation du projet ». Aucune nouvelle recherche envoyée.
RECETTE http://127.0.0.1:3200 inchangée, node 17887.

## 9. Verdict

WEB SEARCH SIMPLIFIED
DEV DELIVERED — REMOTE SOURCE VERIFIED
READY FOR USER ACCEPTANCE

R5 IN PROGRESS.
ML5 OPEN.
R6 NOT STARTED.
NO RELEASE.
NOT ADOPTED.

END OF REVIEW PACK
