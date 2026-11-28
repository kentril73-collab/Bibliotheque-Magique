# Magic Library — Item descriptions

(French / English names as displayed in game. Version française : [Descriptions_objets_FR.md](Descriptions_objets_FR.md))

## Sorting

| Item | Description |
|---|---|
| **Sorting Chest** / Coffre trieur | Receives the enchanted books to be filed (54 slots). When triggered, each book goes to the chest of its category and level. |
| **Sorter Monitor** / Moniteur Trieur | Starts the sort of the nearest Sorting Chest (3 blocks maximum). Replaces the lever. |

## Category chests (levels 1 to 5)

| Item | Description |
|---|---|
| **Weapons Chest L1–L5** / Coffre Armes N1–N5 | Stores sword enchantment books (Sharpness, Fire Aspect, Looting…). The level is that of the book's highest enchantment. |
| **Armor Chest L1–L5** / Coffre Armure N1–N5 | Stores armor enchantment books (Protection, Thorns…). The level is that of the book's highest enchantment. |
| **Tools Chest L1–L5** / Coffre Outils N1–N5 | Manual storage chest for tool books. Automatic sorting sends no book to it. |
| **Ranged Chest L1–L5** / Coffre Distance N1–N5 | Stores bow, crossbow and trident enchantment books (Power, Punch, Flame…). |
| **Misc Chest L1–L5** / Coffre Utilitaire N1–N5 | Stores universal enchantments (Mending, Unbreaking, Efficiency…), curses and books mixing several categories. |
| **Large category chest** / Grand coffre de catégorie | Two identical chests, side by side and facing the same way, form a 54-slot large chest. Valid for all category chests. |
| **Magic Chest** / Coffre Magique | Free storage chest with 27 slots (54 as a large chest). It is not a sorting destination. |

## Splitting

| Item | Description |
|---|---|
| **Splitter Chest (input)** / Coffre Éclateur (entrée) | Receives books carrying several enchantments (27 slots), waiting to be split. |
| **Splitter Chest (output)** / Coffre Éclateur (sortie) | Receives the split books, each with a single enchantment (27 slots). Place it within 32 blocks of the input. |
| **Splitter Monitor** / Moniteur Éclateur | Starts splitting the books of the nearest Splitter Chest (input) (3 blocks maximum). |
| **Split Trigger** / Déclencheur d'éclatement | Optional. A lever attached to this block triggers the splitting of a source up to 16 blocks away. |

## Stocks and retrieval

| Item | Description |
|---|---|
| **Receiver Chest** / Coffre Receveur | Receives the books requested from the Stock Monitor (27 slots). It is the player's pick-up point. |
| **Stock Monitor** / Moniteur des Stocks | Lets you search for an enchantment by category and level, view the stocks and transfer a book to the neighboring Receiver Chest. |
| **Super Monitor** / Super Moniteur | Combines the three monitors in one block: sort, split, search and view the stocks, with a system diagnostic. |

## Notes

- The Stock Monitor reads the category chests and the Magic Chests that are already loaded. It ignores the Sorting Chest, the Splitter Chests and the Receiver Chests.
- A multi-enchantment book stays intact during a transfer.
- There is no per-category monitor (Armor, Tools, Ranged, Misc) and no All_Lvl Chest in the final version.
