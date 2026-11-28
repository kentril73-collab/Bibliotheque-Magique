# Bibliothèque Magique — Description des objets

(Noms français / anglais tels qu'affichés en jeu. English version: [Descriptions_objets_EN.md](Descriptions_objets_EN.md))

## Tri

| Objet | Description |
|---|---|
| **Coffre trieur** / Sorting Chest | Reçoit les livres enchantés à classer (54 emplacements). Au déclenchement, chaque livre part dans le coffre de sa catégorie et de son niveau. |
| **Moniteur Trieur** / Sorter Monitor | Lance le tri du Coffre trieur le plus proche (3 blocs maximum). Remplace le levier. |

## Coffres de catégorie (niveaux 1 à 5)

| Objet | Description |
|---|---|
| **Coffre Armes N1–N5** / Weapons Chest L1–L5 | Stocke les livres d'enchantement d'épée (Tranchant, Aura de feu, Butin…). Le niveau est celui du plus haut enchantement du livre. |
| **Coffre Armure N1–N5** / Armor Chest L1–L5 | Stocke les livres d'enchantement d'armure (Protection, Épines…). Le niveau est celui du plus haut enchantement du livre. |
| **Coffre Outils N1–N5** / Tools Chest L1–L5 | Coffre de stockage manuel pour les livres d'outils. Le tri automatique n'y envoie aucun livre. |
| **Coffre Distance N1–N5** / Ranged Chest L1–L5 | Stocke les livres d'enchantement d'arc, d'arbalète et de trident (Puissance, Frappe, Flamme…). |
| **Coffre Utilitaire N1–N5** / Misc Chest L1–L5 | Stocke les enchantements universels (Raccommodage, Solidité, Efficacité…), les malédictions et les livres mélangeant plusieurs catégories. |
| **Grand coffre de catégorie** / Large category chest | Deux coffres identiques, côte à côte et de même orientation, forment un grand coffre de 54 emplacements. Valable pour tous les coffres de catégorie. |
| **Coffre Magique** / Magic Chest | Coffre de stockage libre de 27 emplacements (54 en double). Il n'est pas une destination du tri. |

## Éclatement

| Objet | Description |
|---|---|
| **Coffre Éclateur (entrée)** / Splitter Chest (input) | Reçoit les livres portant plusieurs enchantements (27 emplacements), en attente d'être séparés. |
| **Coffre Éclateur (sortie)** / Splitter Chest (output) | Reçoit les livres séparés, chacun avec un seul enchantement (27 emplacements). À placer à moins de 32 blocs de l'entrée. |
| **Moniteur Éclateur** / Splitter Monitor | Lance l'éclatement des livres du Coffre Éclateur (entrée) le plus proche (3 blocs maximum). |
| **Déclencheur d'éclatement** / Split Trigger | Optionnel. Un levier collé à ce bloc déclenche l'éclatement d'une source située jusqu'à 16 blocs. |

## Stocks et récupération

| Objet | Description |
|---|---|
| **Coffre Receveur** / Receiver Chest | Reçoit les livres demandés depuis le Moniteur des Stocks (27 emplacements). C'est le point de retrait du joueur. |
| **Moniteur des Stocks** / Stock Monitor | Permet de rechercher un enchantement par catégorie et par niveau, de consulter les stocks et de transférer un livre vers le Coffre Receveur voisin. |
| **Super Moniteur** / Super Monitor | Regroupe en un seul bloc les trois moniteurs : trier, éclater, rechercher et consulter les stocks, avec un diagnostic du système. |

## Notes

- Le Moniteur des Stocks lit les coffres de catégorie et les Coffres Magiques déjà chargés. Il ignore le Coffre trieur, les Coffres Éclateurs et les Coffres Receveurs.
- Un livre multi-enchanté reste intact lors d'un transfert.
- Il n'existe pas de moniteur par catégorie (Armure, Outils, Distance, Utilitaire) ni de Coffre All_Lvl dans la version finale.
