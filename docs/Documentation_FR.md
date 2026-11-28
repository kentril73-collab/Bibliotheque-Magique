# Bibliothèque Magique — Documentation utilisateur (français)

Version 1.0.0 · Minecraft Bedrock 1.21.100 ou ultérieur · compatible Realms · aucune option expérimentale requise.
English version: [Documentation_EN.md](Documentation_EN.md)

## 1. Installation

1. Double-cliquez sur `Bibliotheque-Magique_v1.0.0.mcaddon` : Minecraft s'ouvre et importe les deux packs.
2. Créez ou modifiez un monde, puis activez **Bibliothèque Magique BP** (comportement) **et** **Bibliothèque Magique RP** (ressources). Les deux sont indispensables : sans le pack de ressources, les textures, les noms et l'écran des grands coffres sont incorrects.
3. Quittez complètement Minecraft puis relancez-le après une mise à jour du pack.
4. **Realms** : importez l'addon dans le monde du Realm depuis le menu de gestion du monde, puis activez les deux packs.

À savoir :
- **Faites une sauvegarde du monde** avant d'importer une nouvelle version.
- La langue du jeu choisit automatiquement le français ou l'anglais ; les autres langues affichent l'anglais. Exception : le titre de la fenêtre d'un coffre (« Coffre trieur », « Coffre Éclateur (entrée) »…) reste toujours en français.

## 2. Présentation

Le stockage des livres enchantés devient vite ingérable. La Bibliothèque Magique les range pour vous : déposez vos livres dans le **Coffre trieur**, actionnez le **Moniteur Trieur**, et chaque livre part dans le coffre de sa **catégorie** et de son **niveau**. Un **Moniteur des Stocks** (ou le **Super Moniteur**) retrouve ensuite un enchantement précis et l'envoie dans un **Coffre Receveur**.

| Élément | Rôle |
|---|---|
| Coffre trieur (54 emplacements) | Reçoit les livres à classer |
| Coffres de catégorie N1 à N5 | Armes, Armure, Outils, Distance, Utilitaire (27 emplacements, 54 en grand coffre) |
| Coffre Magique | Stockage libre, jamais une destination du tri |
| Coffres Éclateurs (entrée / sortie) | Séparent un livre multi-enchanté en livres à un seul enchantement |
| Coffre Receveur | Point de retrait des livres demandés |
| Moniteur Trieur / Éclateur / des Stocks | Remplacent le levier et ouvrent les menus |
| Super Moniteur | Réunit les trois moniteurs dans un seul menu, avec diagnostic |

Les recettes se débloquent dès que vous possédez un coffre. Description de chaque objet : [Descriptions_objets_FR.md](Descriptions_objets_FR.md). Textes du livre-manuel illustré : [Livre/Livre_FR.md](Livre/Livre_FR.md).

## 3. Fonctionnement des coffres

### Coffres de catégorie

Cinq familles, cinq niveaux chacune : **Armes**, **Armure**, **Outils**, **Distance**, **Utilitaire**. Recette : sur la ligne centrale, *Coffre – Panneau – objet de la catégorie* ; les planches (toutes essences) donnent le niveau.

| Famille | Objet de la ligne centrale |
|---|---|
| Armes | une épée |
| Armure | n'importe quelle pièce d'armure |
| Outils | pioche, hache, pelle ou houe |
| Distance | arc, arbalète ou trident |
| Utilitaire | table de fabrication |

Planches : N1 = 1, N2 = 2, N3 = 3 (rangée du bas), N4 = 3 en bas + 1 en haut à gauche, N5 = 3 en bas + 2 en haut à gauche. Pour N1 et N2, les planches peuvent être en haut ou en bas. Le **Coffre trieur** se fabrique sans forme : coffre + panneau + levier.

### Grands coffres

Posez **deux coffres identiques, dans la même orientation, côte à côte** : ils forment un grand coffre de **54 emplacements** (illustration continue sur les deux blocs). Posez-les en étant **accroupi** pour qu'ils restent séparés. Casser une moitié rend l'autre à l'état simple, sans perte d'objets.

### Utilisation et récupération

- Clic droit pour ouvrir. Les entonnoirs fonctionnent comme avec un coffre normal (un objet toutes les 8 ticks).
- Pour récupérer un coffre : frappez-le (1 coup en créatif, 2 avec une hache, 5 sinon) ou minez-le (1,5 s). Son contenu est restitué au sol.
- Pour poser un bloc contre un coffre, **accroupissez-vous** comme avec un coffre vanilla.
- Les explosions ne détruisent pas ces coffres (protection des inventaires).
- Le Coffre Magique n'a pas de recette : `/give @s ktl73_bib_mag:cm_single` ou menu créatif.

## 4. Système de niveaux

Le **niveau d'un livre est le niveau le plus haut** de ses enchantements, plafonné à 5. Un livre « Tranchant IV » va donc dans le **Coffre Armes N4**.

La **catégorie** dépend des enchantements :
- **Armes** : Tranchant, Châtiment, Fléau des arthropodes, Recul, Aura de feu, Butin, Affilage, Densité, Brèche, Fente.
- **Armure** : Protection (et ses variantes), Chute amortie, Épines, Apnée, Affinité aquatique, Agilité aquatique.
- **Distance** : Puissance, Frappe, Flamme, Tir multiple, Perforation, Charge rapide, Empalement, Impulsion, Loyauté, Canalisation.
- **Utilitaire** : tout le reste — Raccommodage, Solidité, Toucher de soie, Efficacité, Fortune, Chance de la mer, Appât, Infinité, Semelles givrantes, Vitesse des âmes, Furtivité rapide, Rafale, malédictions — **et** les livres mélangeant plusieurs familles (ex. Tranchant IV + Raccommodage I → Utilitaire N4, livre intact).
- Les coffres **Outils** servent au stockage manuel : le tri automatique ne leur envoie aucun livre.

## 5. Utilisation du livre enchanté et des moniteurs

### Trier

1. Placez le **Coffre trieur** et, à **3 blocs maximum**, un **Moniteur Trieur** (un levier fonctionne aussi).
2. Placez les coffres de catégorie à **32 blocs maximum** du trieur.
3. Mettez les livres dans le trieur, puis cliquez sur le moniteur. Chaque livre part dans le coffre de sa famille et de son niveau ; sans coffre disponible (ou coffre plein), il reste dans le trieur. Un message résume le tri.

### Éclater un livre multi-enchanté

Mettez-le dans le **Coffre Éclateur (entrée)**, placez un **Coffre Éclateur (sortie)** à moins de 32 blocs, puis cliquez sur le **Moniteur Éclateur** (à 3 blocs). Un **Déclencheur d'éclatement** collé à un levier permet d'agir jusqu'à 16 blocs.

### Rechercher et récupérer

1. Placez un **Moniteur des Stocks** (ou un Super Moniteur) et un **Coffre Receveur** dans les 26 cases voisines du moniteur.
2. Clic droit sur le moniteur (sans s'accroupir) : le menu affiche vos compteurs (livres, enchantements, catégories).
3. **Rechercher un livre** : choisissez la catégorie et le niveau, puis cliquez sur un enchantement de la liste, puis **Transférer**. Une pile est envoyée dans le Coffre Receveur, intacte, avec tous ses enchantements.
4. **Consulter les stocks** donne le détail par catégorie ; **Récupérer les livres disponibles** reprend la dernière recherche.
5. Le **Super Moniteur** ajoute *Trier les livres*, *Éclater les livres* et un **Diagnostic système** (état du câblage).

Le moniteur lit les coffres simples et grands déjà chargés dans la même dimension ; il ignore le trieur, les éclateurs et les receveurs. Restez à moins de 8 blocs du moniteur.

## 6. Dépannage

| Problème | Solution |
|---|---|
| Textures roses ou noms bruts | Activez aussi le pack de ressources, puis redémarrez Minecraft. |
| Un grand coffre n'affiche que 27 emplacements | Vérifiez que le pack de ressources est actif et à jour ; redémarrez le jeu. |
| Le tri ne range rien | Un coffre de la bonne catégorie et du bon niveau doit se trouver à ≤ 32 blocs du trieur, chargé et non plein ; le moniteur doit être à ≤ 3 blocs. |
| Le livre reste dans le trieur | Pas de coffre correspondant (ou plein) ; les coffres Outils ne reçoivent rien automatiquement. |
| Le moniteur affiche « Impossible de terminer » | Lisez la raison : trop loin (8 blocs), Coffre Receveur absent, bloc retiré. Rouvrez le menu. |
| « Fermez le chat… » | Fermez le chat ou l'interface ouverte, puis recommencez. |
| La recherche ne trouve rien | Seuls les coffres chargés (chunks proches) de la même dimension sont lus. |
| Impossible de poser un bloc contre un coffre | Accroupissez-vous. |
| Anciens coffres après une mise à jour | Ils sont convertis au chargement ; un surplus éventuel est déposé au-dessus du coffre. Videz-les avant la mise à jour par précaution. |
| Erreur d'activation / pack refusé | Version de Minecraft ≥ 1.21.100 requise. |
