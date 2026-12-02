# Contrat visuel — Dictée compositeur (ML3)

| Champ | Valeur |
|---|---|
| Date | 2026-11-27 |
| Figma file | `itgvCulInEnFY6DvgIegvP` |
| Compositeur | `NoraConversation` / `.fig-travail-composer` |
| Tokens | fond `#151c29` · bord `#273049` / `#272e49` · accent `#7368e8` · muted `#9aa9c2` · encre `#f4f6fc` |

## Principe

Le compositeur **morphe sur place** — pas de panneau flottant au-dessus du micro.
Référence Figma : **05.18 Repos** (`1382:156`), **05.21 Écoute visible** (`1382:417` / `1381:235`).

## Repos (idle)

Dans `.fig-travail-composer-row` : `+` · textarea · **micro 35×35** bord `#272e49` · **Envoyer**.

Icônes : `/figma-dictation/mic.svg` (24px), `/figma-dictation/send.svg`.

## Dictée active (shell)

`data-dictation-active="1"` sur `.fig-travail-composer` : la rangée masque `+`, textarea, Envoyer ; le shell remplit le compositeur.

```
[px 16 py 12, bg #151c29, border #273049, radius 15]
  Contenu :
    label 13px #9aa9c2 « Brouillon existant · conservé » (si baseline non vide)
    brouillon baseline 15px #f4f6fc (lecture seule, non écrasé)
    label « Transcription — vous pouvez corriger »
    transcription éditable 15px #f4f6fc (textarea du shell, même encre)
    le champ grandit et rétrécit avec le texte, jusqu'à min(36vh, 280px), puis défile à l'intérieur
  Barre de commandes h=46 gap=10 :
    Annuler 40×46 → cancel.svg
    Signal + MM:SS + onde (36 barres #7368e8, 3px, gap 3px, historique d'amplitude, la plus récente à droite)
    Réduire/Agrandir 40×46 → collapse.svg / expand.svg (masque provisoire, capture continue)
    Stop 40×46 bg #7368e8 radius 11 → stop.svg
```

## Phases → attributs

| Phase UI | `data-phase` | `data-figma-state` | Figma |
|---|---|---|---|
| Connexion micro | `requesting` | `connexion` | chargement + barre désactivée |
| Écoute, texte visible | `listening` | `écoute-visible` | `1382:417` |
| Écoute, texte masqué | `listening` | `masquée` | masquée |
| Finalisation | `finalizing` | `finalisation` | stop `aria-busy` |
| Erreur / refus micro | `error` | — (retour idle) | `alert.svg` + message |
| Repos | `idle` | — | `1382:156` |

## Intégrité brouillon (NoraConversation)

- Le texte édité dans le shell est l'autorité jusqu'à la finalisation.
- Les deltas du fournisseur s'y ajoutent. Ils ne restaurent pas un passage corrigé ou supprimé.
- Jamais `onDraft` avec le provisoire pendant l’écoute. Le brouillon persistant ne bouge pas.
- Finaliser : `onDraft` du texte réconcilié, une fois. Le `draft` serveur n'écrase pas les corrections.
- Un complément fournisseur non réconcilié reste visible. La finalisation est alors partielle.
- Annuler : abandonner le texte de la session et restaurer le baseline capturé à l’ouverture.
- Dictée active : Envoyer indisponible, Enter du compositeur bloqué, saisie multiligne possible dans le shell.
- La capture audio ne dépend pas du focus du champ.
- `composerLocked` prime sur tout.
- L'erreur au repos reste sous la rangée `+` · texte · micro · Envoyer, sans empiler ces commandes.
- Le champ de transcription utilise le même plafond que le compositeur nominal : `min(36 % de la fenêtre, 280px)`. En dessous, sa hauteur suit le texte. Au-delà, le défilement reste dans le champ. Le curseur et la sélection ne bougent pas lors d'un agrandissement.
- L'onde est un historique glissant de l'amplitude temporelle du microphone. Une mesure nouvelle entre à droite. Le silence reste au plancher `0.12`. `prefers-reduced-motion` affiche le niveau courant sans le faire défiler.

## Accessibilité

- `aria-label` sur annuler / stop / bascule transcription.
- `role="status"` sur le shell actif ; `role="alert"` sur les erreurs idle.
- `focus-visible` accent sur tous les boutons.

## Hors scope

Pas de panneau flottant, pas de TTS, pas de nouvelle route.