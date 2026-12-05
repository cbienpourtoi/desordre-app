# Plan : appli du Désordre Hivernal 2026

Document de cadrage destiné à Claude Code. Il décrit le contexte, les principes non négociables, les fonctionnalités par ordre de priorité et la façon de travailler. La stack technique n'est pas imposée : Claude Code la propose (voir § 9).

---

## 1. Contexte

- **Évènement** : le Désordre Hivernal 2026, séjour queer orienté BDSM, kinks, fétichismes et sexualités alternatives.
- **Dates** : du mercredi 30 décembre 2026 (arrivée 18h30-20h) au dimanche 3 janvier 2027.
- **Lieu** : Les Belmondières, 72350 Brûlon (Sarthe). Zone rurale, **réseau mobile incertain**, hôpitaux à plus de 30 min.
- **Organisation** : 4 personnes d'orga + 1 personne en cuisine. Évènement participatif : les participataires (« pax ») proposent elleux-mêmes ateliers, animations et annonces.
- **Outils existants** :
  - un serveur **Discord** où tout le monde est présent (dont un fil de présentations des pax) ;
  - beaucoup de **rituels papier** : tableau de planning en libre accès, « Bon KOINK » (petites annonces en post-it), « courriers du cœur et du cul » (enveloppes A5 + fils rouges), **criée** quotidienne vers 13h (appelée « criée de 13h12 ») avec deux boîtes à mots (infos prioritaires / « rab de frites »), tableaux de triggers devant chaque espace, isoloirs avec affichage libre/occupé.
- **Source** : la FAQ complète de l'évènement est fournie à part (fichier texte). Elle sert de contenu pour la section Infos et de référence pour le vocabulaire.

## 2. Objectif

Créer une **PWA** qui apporte de la valeur **avant et pendant** l'évènement **sans diminuer la qualité ni la quantité des interactions en vrai**.

L'appli **prolonge** les rituels papier, elle ne les remplace pas.

## 3. Principes non négociables

Chaque fonctionnalité doit respecter ces règles. En cas de doute, la règle gagne sur la fonctionnalité.

### 3.1 Pro-réel
1. **Chaque fonctionnalité sociale renvoie vers le réel** : on répond à une annonce en allant voir la personne ou en lui glissant un mot dans son enveloppe.
2. **Aucune messagerie** : ni chat, ni commentaires, ni réponses dans l'appli.
3. **Pas de likes, pas de flux infini, pas de compteurs publics** (participant·es, vues, « untel a vu ton profil »).
4. **Notifications logistiques uniquement** (criée, prochain atelier, rappels de préparation, traitement), jamais sociales. Toutes désactivables.
5. **Sessions courtes** : on ouvre, on a l'info, on ferme. L'écran « Maintenant » tient sur un seul écran de téléphone.

### 3.2 Le tableau papier fait foi
- Pour le **planning**, le tableau physique est la référence. L'appli affiche en permanence un rappel discret : « Le tableau de la cantine fait foi ».
- Pour le **Bon KOINK**, l'appli et le tableau sont **deux canaux complémentaires sans synchronisation** : une annonce existe soit sur papier, soit dans l'appli. L'appli indique « Encore plus d'annonces sur le tableau de la cantine ».
- Les **tableaux de triggers restent 100 % papier**. L'appli ne fait qu'afficher la liste des triggers déclarés (mise à jour par l'orga) et la BD explicative.

### 3.3 Vie privée et sécurité
- Ces données sont **sensibles au sens du RGPD** (orientation sexuelle, pratiques) : collecter le strict minimum, héberger en Europe, et pas de services d'analytics ni de trackers tiers.
- **Effacement automatique de toutes les données personnelles le 10 janvier 2027** (J+7), annoncé dès l'onboarding. Le traitement doit être testé.
- **Jamais de champ « statut IST » ni d'information de santé** dans les profils, annonces ou statuts (les tours publics de statut sont interdits par l'évènement).
- **Aucune fonctionnalité qui incite à consommer** (alcool, substances). C'est une règle de modération à poser pour le KOINK.
- **Signalements HDVSS** : l'appli renvoie vers le formulaire existant de l'orga (lien fourni par l'orga). Ce circuit n'est **pas** reconstruit.
- Pas de géolocalisation. Les métadonnées EXIF des photos sont supprimées à l'upload.
- Visibilité limitée aux membres du serveur Discord de l'évènement.

### 3.4 Accessibilité
- Beaucoup de pax ont des **troubles de l'attention** : étapes courtes, cases à cocher, rappels, textes courts avec pictos.
- **Mode sombre par défaut** et luminosité basse (usage dans des espaces sombres).
- Lisible hors ligne pour tout ce qui est critique (Infos, Urgences, planning en cache).
- Contrastes et tailles de texte accessibles.

### 3.5 Langue et ton
- Interface en **français**, en **écriture inclusive** dans le registre de l'évènement (participataires, toustes, iel, celleux…). Ton chaleureux et un peu joueur.
- Identifiants de code en anglais.

## 4. Rôles

Les rôles sont dérivés des **rôles Discord**, avec une correspondance configurable :

| Rôle | Droits |
|---|---|
| Pax | Tout l'usage normal |
| Scribe | Saisir et éditer les ateliers du planning (rôle attribué par shift) |
| Orga | Administration : contenus Infos, contacts, checklists, criée, modération, feature flags, triggers déclarés |

## 5. Fonctionnalités par priorité

Livrer **lot par lot**, chaque lot étant déployable seul. Si on n'arrive pas au bout, ce n'est pas grave : les premiers lots doivent tenir seuls.

### P1 : le socle

#### F1. Connexion Discord et onboarding
- Connexion via Discord (OAuth), **réservée aux membres du serveur** de l'évènement.
- L'onboarding, en 3 écrans maximum :
  1. ajouter l'appli à l'écran d'accueil (expliquer que c'est obligatoire sur iPhone pour recevoir les notifications) ;
  2. activer les notifications (facultatif, par type) ;
  3. notice de confidentialité courte (données minimales, effacement le 10/01/2027).
- **Critères d'acceptation** : un compte Discord hors du serveur est refusé. Les rôles Discord sont bien reflétés.

#### F2. Infos hors ligne
- **FAQ complète**, découpée par sections, avec **recherche plein texte hors ligne**.
- **Lexique**, **gestes de communication** (illustrés si possible), **liste des pratiques**, **BD sur les tableaux de triggers** (image fournie par l'orga), **liste des triggers déclarés** (éditable par l'orga).
- **Urgences et contacts**, accessibles en 1 tap depuis n'importe quel écran :
  - appel direct au **15** et au **112**, **SMS au 114** (urgences pour les personnes sourdes ou qui ne peuvent pas parler) ;
  - adresse exacte du lieu, à copier ou lire aux secours ;
  - **pharmacies** avec horaires et indicateur **« ouvert / fermé maintenant »**, calculé en Europe/Paris en tenant compte des jours fériés (**1er janvier**). Lien vers le **3237** (pharmacie de garde) ;
  - **hôpitaux** avec l'avertissement **« ⚠️ À éviter pour les personnes trans »** bien visible, et le temps de trajet ;
  - **contacts externes** en cas de bris de consentement, avec leurs horaires et l'indication « joignable maintenant » ;
  - **isoloirs** : l'un 24h/24, l'autre de 10h à 22h ;
  - où trouver les boîtes de prophylaxie et le stock de masques.
- Tout est **éditable par l'orga** dans l'admin.
- **Données à vérifier par l'orga avant mise en ligne** (copier-coller suspects dans la FAQ) :
  - la Maison de Santé de Brûlon a le même numéro que la Pharmacie de Sainte-Suzanne (02 43 95 62 99) ;
  - la Maison médicale de Sainte-Suzanne et le CH Pôle Santé Sarthe et Loir ont la même adresse (12 rue du Verger) ;
  - le code postal de la Pharmacie de Brûlon est indiqué en 72540 au lieu de 72350.
- **Critères d'acceptation** : en mode avion, après une première visite, la FAQ, la recherche et les urgences fonctionnent. L'indicateur ouvert/fermé est juste le 1er janvier.

#### F3. Préparation (pensée pour les TDAH)
- Des **to-do lists** « à faire » et « à avoir », créées par l'orga à partir de modèles, et que chaque personne peut compléter avec ses propres items.
- Des **étapes courtes et cochables**. Exemples : faire un test en cas de doute, vérifier ses traitements, préparer sa petite pharmacie, prendre sa cup ou sa gourde, apporter de la déco selon les moodboards, apporter un livre pour la bibliothèque, **décorer son enveloppe A5**, **préparer ses fils rouges**, prendre un plat étiqueté pour le buffet du mercredi (**sans œufs** : allergie mortelle sur place).
- **Rappels échelonnés**, configurables par l'orga : J-14 (16/12), J-7 (23/12), J-2 (28/12), la veille (29/12) et le jour J (30/12). Chaque rappel indique les 2-3 prochaines étapes, pas toute la liste.
- **Rappels santé** : vaccins, tests en cas de doute, prévenir l'orga en privé si on est malade (lien email ou formulaire de l'orga).
- **Critères d'acceptation** : les rappels partent à la bonne heure (Europe/Paris), et une étape cochée n'est plus rappelée.

#### F4. Planning « Maintenant » et « Mon prochain truc »
- **Écran d'accueil « Maintenant »** : ce qui se passe maintenant, ce qui vient juste après, et le reste de la journée.
- **Saisie des ateliers** :
  - par les **auteur·ices elleux-mêmes**, grâce à un QR code collé sur le tableau qui mène à un formulaire de 20 secondes (titre, horaire, lieu, description courte, format éventuel comme « mixité choisie ») ;
  - par la personne **scribe**, qui complète ce qui manque deux fois par jour.
- **Photo du tableau**, en secours : n'importe qui peut publier une photo horodatée du tableau.
- **« Mon prochain truc »** : les ateliers marqués « j'y vais » et des rappels personnels (prise de traitement…), avec une notification 15 minutes avant.
- **Alerte criée** : une notification vers 13h00 (« Criée à 13h12 ! »), avec des jours configurables par l'orga.
- **Critères d'acceptation** : le planning en cache reste lisible hors ligne, avec l'heure de dernière mise à jour affichée.

### P2 : le lien entre les gens

#### F5. Profils et trombi
- Les profils sont **opt-in**. Champs possibles : pseudo, pronoms, photo (visage ou non), centres d'intérêt, fils rouges, pratiques et envies.
- La **visibilité se règle champ par champ** (visible / masqué).
- **Vue « visages »** (grille de photos) pour retrouver quelqu'un, et **recherche par pseudo ou centre d'intérêt**.
- **Import depuis le fil Discord des présentations, uniquement avec accord** : soit la personne lance l'import elle-même, soit elle met une réaction ✅ sous son message. Une modification ou une suppression sur Discord est répercutée dans l'appli.
- **Critères d'acceptation** : aucun profil n'existe sans action explicite de la personne. On peut tout supprimer en 1 tap.

#### F6. Criée numérique et récap
- On dépose un mot dans la **boîte « infos prioritaires »** ou dans la **boîte « rab de frites »** à tout moment.
- **Vue orga** : la liste des mots du jour, prête pour la criée de 13h12.
- **Récap** publié après la criée : **5 lignes maximum, avec des pictos**, pour celleux qui ont raté ou sont parti·es pendant le rab de frites (remède anti-FOMO).

#### F7. Intentiomètre
- Sur chaque atelier : « je viens » ou « peut-être ».
- Le résultat est **visible uniquement par l'auteur·ice de l'atelier et par l'orga**, pas par les autres pax (pas de compteur public).

#### F8. Bouton « un peu seul·e »
- Accessible depuis l'accueil, **discret**, et **rien n'est enregistré ni visible des autres**.
- Il propose dans l'ordre :
  1. ce qui se passe maintenant ou bientôt ;
  2. des annonces KOINK du moment ;
  3. la chillroom et les jeux ;
  4. le texte de la FAQ sur le FOMO et la peur de l'ennui ;
  5. les isoloirs ;
  6. le support émo (comment le reconnaître à son signe distinctif, enveloppe support émo).

### P3 : social avancé et fun

#### F9. Bon KOINK numérique
- Des annonces courtes, avec une **expiration choisie à la publication** (24h maximum), puis supprimées automatiquement.
- **Pas de réponse dans l'appli.** Chaque annonce affiche : « Intéressé·e ? Va voir la personne ou glisse un mot dans son enveloppe. »
- Un bandeau rappelle : « Encore plus d'annonces sur le tableau de la cantine ».
- **Modération** : bouton « signaler » vers l'orga, et règles affichées (consentement, aucune incitation à consommer).

#### F10. Mode Interaction
- Une **liste dédiée** « Dispos maintenant ».
- Chacun·e choisit son mode : **« dispo pour interagir »** ou **« envies du moment »**, avec un texte libre court et des étiquettes facultatives tirées de la liste des pratiques.
- **Expiration automatique** (1h par défaut). Un rappel demande « Toujours dispo ? » pour renouveler.
- **On s'enlève de la liste en 1 tap**, depuis l'appli comme depuis la notification.
- Pas de chat et pas de matching.
- Fonctionnalité derrière un **feature flag**, à activer seulement après validation par l'orga et lae référent·e trigger.

#### F11. Binôme de préparation
- Deux personnes se mettent en binôme, avec l'accord des deux.
- Chacune voit la progression de l'autre dans sa checklist.
- Un bouton « petit coup de coude » envoie une relance prédéfinie (pas de texte libre).

#### F12. Le moment 13h12
- Chaque jour à **13h12** (Europe/Paris), un clin d'œil apparaît dans toute l'appli. Exemples : un canard 🦆 « KOINK », une perle du séjour choisie par l'orga, un changement de thème éphémère.
- Le contenu est éditable par l'orga.

### Bot Discord (lot transverse, à partir de P2)
- Publie automatiquement les nouveaux ateliers (et les annonces KOINK si elles sont activées) dans un salon dédié.
- Commandes `/propose` (crée un atelier) et `/koink` (crée une annonce).
- Gère l'import des présentations avec opt-in (F5).
- Les commandes sensibles ne répondent qu'en messages éphémères.

## 6. Hors périmètre (ne pas développer)

- Messagerie, commentaires, réactions.
- Upload de photos et vidéos de l'évènement (seules les photos de profil et la photo du tableau sont autorisées).
- Numérisation des tableaux de triggers, des isoloirs, des enveloppes et de la criée orale.
- Statut IST ou santé, géolocalisation, matching.
- Pour cette édition : buffet avec allergènes, grille des shifts, état des espaces et privatisation des chambres, module support émo complet, navettes. Ce sont des idées pour plus tard.

## 7. Données (indicatif)

À adapter selon la stack retenue :

- `User` (id Discord, pseudo, avatar, rôles)
- `Profile` (champs avec visibilité par champ)
- `Workshop` (titre, début, fin, lieu, description, auteur·ice, source : appli / scribe)
- `Intention` (utilisateur·ice, atelier, valeur)
- `BoardPhoto` (image, date)
- `KoinkPost` (texte, auteur·ice, `expires_at`)
- `InteractionStatus` (utilisateur·ice, mode, texte, étiquettes, `expires_at`)
- `CrieeNote` (texte, boîte, jour), `CrieeRecap` (jour, contenu)
- `ChecklistTemplate`, `ChecklistItem`, `UserChecklistState`
- `Reminder` (planifié, personnel ou global), `Buddy`
- `InfoPage` (markdown), `Contact` (nom, téléphone, URL, horaires, avertissement), `DeclaredTrigger`
- `PushSubscription`

Tous les objets personnels sont supprimés par le traitement d'effacement du 10/01/2027.

## 8. Hébergement

- **Contrainte** : tout doit pouvoir tourner sur **une seule petite machine Linux** (Docker Compose ou équivalent), avec peu de RAM, en Europe.
- Options envisagées :
  1. **petit VPS européen** (recommandé) ;
  2. **machine à domicile** (Raspberry Pi ou vieux PC) derrière une Freebox, exposée via un tunnel (Cloudflare Tunnel ou équivalent) pour ne pas ouvrir de ports. Risque : personne à la maison pendant l'évènement en cas de coupure.
- Fournir un **guide de déploiement pas à pas** (README en français), avec HTTPS, des sauvegardes jusqu'au 10/01/2027 puis leur suppression, et une supervision minimale (alerte si le service tombe).

## 9. Façon de travailler pour Claude Code

1. **Lire ce plan et la FAQ.** Poser les questions bloquantes avant de coder.
2. **Proposer la stack et l'architecture** dans un fichier `ARCHITECTURE.md`, en justifiant les choix selon ces critères :
   - PWA installable, hors ligne, Web Push (y compris iOS) ;
   - OAuth Discord et rôles ;
   - temps réel léger ;
   - **interface d'admin utilisable par l'orga sans développeur** ;
   - déploiement sur une seule machine, faible coût ;
   - simplicité de maintenance par des bénévoles.
   **Attendre la validation** avant d'implémenter.
3. Implémenter **lot par lot** (P1, puis P2, puis P3). Chaque lot est livrable seul, testé et déployable.
4. Prévoir des **feature flags** par fonctionnalité, activables par l'orga.
5. Fournir des **données de démo** (seed) : faux ateliers, faux profils, FAQ importée.
6. **Tests** a minima :
   - fuseau Europe/Paris et jours fériés (rappels, ouvert/fermé, 13h12) ;
   - fonctionnement hors ligne des Infos et Urgences ;
   - expiration des annonces et statuts ;
   - effacement du 10/01/2027 ;
   - refus des comptes hors serveur Discord.
7. Livrer un README en français : installation, configuration Discord, déploiement, et guide orga (« comment éditer la FAQ, les contacts, la checklist, publier le récap de criée »).

## 10. Calendrier indicatif

| Échéance | Contenu |
|---|---|
| ~15 déc. | Stack validée, F1 + F2 + F3 en ligne (le premier rappel de préparation part le 16/12) |
| ~27 déc. | F4 + lots P2 si possible, test grandeur nature avec quelques pax |
| 30 déc. → 3 janv. | Évènement ; P3 activé seulement si prêt et validé |
| 10 janv. 2027 | Effacement automatique des données |
