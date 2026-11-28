# Magic Library — User documentation (English)

Version 1.0.0 · Minecraft Bedrock 1.21.100 or later · Realms compatible · no experimental toggle required.
Version française : [Documentation_FR.md](Documentation_FR.md)

## 1. Installation

1. Double-click `Bibliotheque-Magique_v1.0.0.mcaddon`: Minecraft opens and imports both packs.
2. Create or edit a world, then enable **Magic Library BP** (behavior) **and** **Magic Library RP** (resources). Both are required: without the resource pack, textures, names and the large-chest screen are wrong.
3. Fully quit and restart Minecraft after updating the pack.
4. **Realms**: import the addon into the Realm's world from the world management menu, then enable both packs.

Good to know:
- **Back up your world** before importing a new version.
- The game language automatically selects French or English; other languages display English. Exception: the title of a chest window ("Coffre trieur", "Coffre Éclateur (entrée)"…) is always shown in French.

## 2. Overview

Storing enchanted books quickly becomes unmanageable. The Magic Library files them for you: drop your books into the **Sorting Chest**, trigger the **Sorter Monitor**, and each book goes to the chest of its **category** and **level**. A **Stock Monitor** (or the **Super Monitor**) then finds a specific enchantment and sends it to a **Receiver Chest**.

| Item | Role |
|---|---|
| Sorting Chest (54 slots) | Receives the books to be filed |
| Category chests L1 to L5 | Weapons, Armor, Tools, Ranged, Misc (27 slots, 54 as a large chest) |
| Magic Chest | Free storage, never a sorting destination |
| Splitter Chests (input / output) | Split a multi-enchantment book into single-enchantment books |
| Receiver Chest | Pick-up point for requested books |
| Sorter / Splitter / Stock Monitor | Replace the lever and open the menus |
| Super Monitor | Combines the three monitors in one menu, with diagnostics |

Recipes unlock as soon as you own a chest. Description of every item: [Descriptions_objets_EN.md](Descriptions_objets_EN.md). Texts of the illustrated manual book: [Livre/Livre_EN.md](Livre/Livre_EN.md).

## 3. How the chests work

### Category chests

Five families, five levels each: **Weapons**, **Armor**, **Tools**, **Ranged**, **Misc**. Recipe: in the middle row, *Chest – Sign – category item*; planks (any wood) set the level.

| Family | Middle-row item |
|---|---|
| Weapons | a sword |
| Armor | any armor piece |
| Tools | pickaxe, axe, shovel or hoe |
| Ranged | bow, crossbow or trident |
| Misc | crafting table |

Planks: L1 = 1, L2 = 2, L3 = 3 (bottom row), L4 = 3 at the bottom + 1 top-left, L5 = 3 at the bottom + 2 top-left. For L1 and L2 the planks may be in the top or the bottom row. The **Sorting Chest** is shapeless: chest + sign + lever.

### Large chests

Place **two identical chests, facing the same way, side by side**: they form a **54-slot** large chest (one continuous illustration across both blocks). Place them while **sneaking** to keep them separate. Breaking one half turns the other back into a single chest, without losing items.

### Use and pick-up

- Right-click to open. Hoppers work like with a normal chest (one item every 8 ticks).
- To pick a chest up: hit it (1 hit in Creative, 2 with an axe, 5 otherwise) or mine it (1.5 s). Its contents drop on the ground.
- To place a block against a chest, **sneak**, as with a vanilla chest.
- Explosions do not destroy these chests (inventory protection).
- The Magic Chest has no recipe: `/give @s ktl73_bib_mag:cm_single` or the Creative menu.

## 4. Level system

A **book's level is the highest level** among its enchantments, capped at 5. A "Sharpness IV" book therefore goes to the **Weapons Chest L4**.

The **category** depends on the enchantments:
- **Weapons**: Sharpness, Smite, Bane of Arthropods, Knockback, Fire Aspect, Looting, Sweeping Edge, Density, Breach, Lunge.
- **Armor**: Protection (and its variants), Feather Falling, Thorns, Respiration, Aqua Affinity, Depth Strider.
- **Ranged**: Power, Punch, Flame, Multishot, Piercing, Quick Charge, Impaling, Riptide, Loyalty, Channeling.
- **Misc**: everything else — Mending, Unbreaking, Silk Touch, Efficiency, Fortune, Luck of the Sea, Lure, Infinity, Frost Walker, Soul Speed, Swift Sneak, Wind Burst, curses — **and** books mixing several families (e.g. Sharpness IV + Mending I → Misc L4, book kept intact).
- **Tools** chests are for manual storage: automatic sorting never sends them any book.

## 5. Using enchanted books and monitors

### Sorting

1. Place the **Sorting Chest** and, **within 3 blocks**, a **Sorter Monitor** (a lever also works).
2. Place the category chests **within 32 blocks** of the sorter.
3. Put the books in the sorter, then click the monitor. Each book goes to the chest of its family and level; with no available chest (or a full one) it stays in the sorter. A message summarizes the sort.

### Splitting a multi-enchantment book

Put it in the **Splitter Chest (input)**, place a **Splitter Chest (output)** within 32 blocks, then click the **Splitter Monitor** (within 3 blocks). A **Split Trigger** placed next to a lever lets you act from up to 16 blocks away.

### Searching and retrieving

1. Place a **Stock Monitor** (or a Super Monitor) and a **Receiver Chest** in the monitor's 26 neighboring cells.
2. Right-click the monitor (not sneaking): the menu shows your counters (books, enchantments, categories).
3. **Search for a book**: choose the category and level, click an enchantment in the list, then **Transfer**. One stack is sent to the Receiver Chest, intact, with all its enchantments.
4. **View the stocks** gives the per-category detail; **Retrieve the available books** reuses the last search.
5. The **Super Monitor** adds *Sort the books*, *Split the books* and a **System diagnostics** screen (wiring status).

The monitor reads single and large chests already loaded in the same dimension; it ignores the sorter, splitters and receivers. Stay within 8 blocks of the monitor.

## 6. Troubleshooting

| Problem | Solution |
|---|---|
| Pink textures or raw names | Also enable the resource pack, then restart Minecraft. |
| A large chest only shows 27 slots | Check that the resource pack is active and up to date; restart the game. |
| Sorting files nothing | A chest of the right category and level must be within 32 blocks of the sorter, loaded and not full; the monitor must be within 3 blocks. |
| A book stays in the sorter | No matching chest (or it is full); Tools chests never receive anything automatically. |
| The monitor shows "Unable to complete" | Read the reason: too far (8 blocks), no Receiver Chest, block removed. Reopen the menu. |
| "Close the chat…" | Close the chat or the open interface, then try again. |
| The search finds nothing | Only loaded chests (nearby chunks) in the same dimension are read. |
| Cannot place a block against a chest | Sneak. |
| Old chests after an update | They are converted on load; any surplus is dropped above the chest. Empty them before updating as a precaution. |
| Activation error / pack rejected | Minecraft ≥ 1.21.100 is required. |
