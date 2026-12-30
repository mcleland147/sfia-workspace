# SFIA Studio Next — PV de recette E4 GitHub

Date : 30/12/2026. Autorité : Morris. Consolidation : cycle 08 D3.
Lane : DEV `http://127.0.0.1:3100`. NO RELEASE.

**E4 HUMAN REAL RECETTE DECLARED ON DEV. E4 RECETTE R01-R07 ACCEPTED BY MORRIS. R08 DEFERRED NOT RUN.**
E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED.
TWO-ACCOUNT HUMAN REAL RECETTE DECLARED BY MORRIS ON DEV.
LOCAL SECOND-ACCOUNT PERSISTENCE NOT OBSERVED.
TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN.

Ce procès-verbal enregistre une recette humaine déclarée. Il ne transforme pas ces essais en preuves automatisées.

## 1. Déclaration Morris

Morris confirme : « on vient de faire tous les tests c'est ok ».

### Compte Morris — déclaré PASS

- Authentification D1 GitHub réelle.
- Projection du login et de l'avatar.
- Autorisation D9 de `sfia-studio-dev`.
- Installation autonome sur son compte personnel.
- Sélection des dépôts `chantiers360` et `sfia-notion-sync`.
- Découverte exacte des dépôts sélectionnés.
- Absence de `sfia-workspace` dans l'inventaire affiché.
- Retrait puis réajout dynamique d'un dépôt.
- Déconnexion locale D9 sans déconnexion D1.
- Reconnexion D9 sans réinstallation de l'App.

### Configuration administrative — déclaré

- Activation de Redirect on update dans `sfia-studio-dev`.
- Retour automatique dans Studio après modification des dépôts GitHub.
- Tests de retrait et de réajout déclarés PASS après cette activation.

### Second compte Ludovic — déclaré PASS

- Authentification réelle sur la même instance DEV.
- Identité personnelle distincte.
- Portefeuille indépendant.
- Autorisation et installation de la même GitHub App sur son propre compte.
- Découverte de ses propres dépôts.
- Cloisonnement des comptes et indépendance des accès.

## 2. Corrélation locale en lecture seule

Observé dans `sfia_next_dev` après la recette, sans jeton ni secret :

- Utilisateur GitHub `mcleland147`, identifiant numérique `295557155`, PilotId `pilot_8932fb1d-7d06-438b-a170-88eda1606ee2`, avatar présent.
- Sessions D1 `github-oauth` uniquement pour cet utilisateur au moment du contrôle.
- Autorisation CONNECTED `iauth_9b31d04c-77ce-4775-9793-9bd9e46365a5`, App ID `6460584`, installation `199302770`, jeton présent sous forme scellée, login `mcleland147`.
- Inventaire ACTIVE : `mcleland147/chantiers360`, `mcleland147/sfia-notion-sync`. `sfia-workspace` absent.
- Anciennes autorisations Morris `REVOKED`, dont un grant App `6460584` antérieur et les grants historiques d'installation `179935689`.
- Grant historique Pilot A DEV : `REQUIRES_REAUTH`, dépôt `mcleland147/chantiers360` en `REMOVED`.

Non observé dans la même base au moment du contrôle :

- utilisateur, compte Better Auth, PilotId, session D1 ou autorisation D9 du second compte ;
- installation distincte du second compte ;
- inventaire de dépôts du second compte.

La déclaration humaine du second compte est conservée comme recette Morris. Elle n'est pas requalifiée en preuve locale de persistance.

## 3. Finitions UX de ce cycle

- E4-R01 : bouton `Plus tard` retiré.
- E4-R02 : messages de retour caducs nettoyés après changement d'état.
- E4-R03 : retour Setup URL déclenche l'actualisation canonique des accès.

Ces finitions sont postérieures à la déclaration Morris. Leur vérification navigateur relève de la qualification technique du candidat final.

## 4. Réserves

- Preuve locale de persistance du second compte : NOT OBSERVED.
- Preuves visuelles Morris : non jointes à ce PV.
- Lecture Git REAL complémentaire hors déclaration : NOT PROVEN dans ce cycle si non rejouée.
- Recette RECETTE R01–R07 déclarée satisfaisante par Morris le 30/12/2026.
- R08 second compte RECETTE reporté, non exécuté, non PASS.
- Persistance locale du second compte toujours NON OBSERVÉE.

## 5. Décision ultérieure

Le 30/12/2026, Morris a accepté E4 avec réserves portées et autorisé l'intégration. Voir `recette-e4-reception-20261230.md`. Ce PV DEV reste l'historique de la recette REAL déclarée.
