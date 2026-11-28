import { world, system, ItemStack, GameMode, BlockPermutation } from "@minecraft/server";
import { installMonitor } from "./monitor.js";
import { bookFamily, enchantmentFamily } from "./enchantments.js";
import { tr } from "./i18n.js";

const NS = "ktl73_bib_mag";
const FAMILY = `${NS}_chest`; // type_family commune à toutes les entités de stockage
const LEGACY_STORAGE = `${NS}:chest_storage`; // ancienne entité unique, migrée automatiquement
const RECEIVER = `${NS}:coffre_receveur`;
const RECEIVER_STORAGE = `${NS}:receveur_storage`;
const HALF_STATE = `${NS}:half`;
// BEGIN GENERATED CHEST CATALOG
const CHEST_CATALOG = [
    {
        "base": "coffre_armure_lvl1",
        "category": "armor",
        "level": 1,
        "blocks": {
            "single": "coffre_armure_lvl1_single",
            "master": "coffre_armure_lvl1_left",
            "slave": "coffre_armure_lvl1_right"
        }
    },
    {
        "base": "coffre_armure_lvl2",
        "category": "armor",
        "level": 2,
        "blocks": {
            "single": "coffre_armure_lvl2_single",
            "master": "coffre_armure_lvl2_left",
            "slave": "coffre_armure_lvl2_right"
        }
    },
    {
        "base": "coffre_armure_lvl3",
        "category": "armor",
        "level": 3,
        "blocks": {
            "single": "coffre_armure_lvl3_single",
            "master": "coffre_armure_lvl3_left",
            "slave": "coffre_armure_lvl3_right"
        }
    },
    {
        "base": "coffre_armure_lvl4",
        "category": "armor",
        "level": 4,
        "blocks": {
            "single": "coffre_armure_lvl4_single",
            "master": "coffre_armure_lvl4_left",
            "slave": "coffre_armure_lvl4_right"
        }
    },
    {
        "base": "coffre_armure_lvl5",
        "category": "armor",
        "level": 5,
        "blocks": {
            "single": "coffre_armure_lvl5_single",
            "master": "coffre_armure_lvl5_left",
            "slave": "coffre_armure_lvl5_right"
        }
    },
    {
        "base": "coffre_outils_lvl1",
        "category": "tools",
        "level": 1,
        "blocks": {
            "single": "coffre_outils_lvl1_single",
            "master": "coffre_outils_lvl1_left",
            "slave": "coffre_outils_lvl1_right"
        }
    },
    {
        "base": "coffre_outils_lvl2",
        "category": "tools",
        "level": 2,
        "blocks": {
            "single": "coffre_outils_lvl2_single",
            "master": "coffre_outils_lvl2_left",
            "slave": "coffre_outils_lvl2_right"
        }
    },
    {
        "base": "coffre_outils_lvl3",
        "category": "tools",
        "level": 3,
        "blocks": {
            "single": "coffre_outils_lvl3_single",
            "master": "coffre_outils_lvl3_left",
            "slave": "coffre_outils_lvl3_right"
        }
    },
    {
        "base": "coffre_outils_lvl4",
        "category": "tools",
        "level": 4,
        "blocks": {
            "single": "coffre_outils_lvl4_single",
            "master": "coffre_outils_lvl4_left",
            "slave": "coffre_outils_lvl4_right"
        }
    },
    {
        "base": "coffre_outils_lvl5",
        "category": "tools",
        "level": 5,
        "blocks": {
            "single": "coffre_outils_lvl5_single",
            "master": "coffre_outils_lvl5_left",
            "slave": "coffre_outils_lvl5_right"
        }
    },
    {
        "base": "coffre_arme_lvl1",
        "category": "weapons",
        "level": 1,
        "blocks": {
            "single": "coffre_arme_lvl1_single",
            "master": "coffre_arme_lvl1_left",
            "slave": "coffre_arme_lvl1_right"
        }
    },
    {
        "base": "coffre_arme_lvl2",
        "category": "weapons",
        "level": 2,
        "blocks": {
            "single": "coffre_arme_lvl2_single",
            "master": "coffre_arme_lvl2_left",
            "slave": "coffre_arme_lvl2_right"
        }
    },
    {
        "base": "coffre_arme_lvl3",
        "category": "weapons",
        "level": 3,
        "blocks": {
            "single": "coffre_arme_lvl3_single",
            "master": "coffre_arme_lvl3_left",
            "slave": "coffre_arme_lvl3_right"
        }
    },
    {
        "base": "coffre_arme_lvl4",
        "category": "weapons",
        "level": 4,
        "blocks": {
            "single": "coffre_arme_lvl4_single",
            "master": "coffre_arme_lvl4_left",
            "slave": "coffre_arme_lvl4_right"
        }
    },
    {
        "base": "coffre_arme_lvl5",
        "category": "weapons",
        "level": 5,
        "blocks": {
            "single": "coffre_arme_lvl5_single",
            "master": "coffre_arme_lvl5_left",
            "slave": "coffre_arme_lvl5_right"
        }
    },
    {
        "base": "coffre_distance_lvl1",
        "category": "ranged",
        "level": 1,
        "blocks": {
            "single": "coffre_distance_lvl1_single",
            "master": "coffre_distance_lvl1_left",
            "slave": "coffre_distance_lvl1_right"
        }
    },
    {
        "base": "coffre_distance_lvl2",
        "category": "ranged",
        "level": 2,
        "blocks": {
            "single": "coffre_distance_lvl2_single",
            "master": "coffre_distance_lvl2_left",
            "slave": "coffre_distance_lvl2_right"
        }
    },
    {
        "base": "coffre_distance_lvl3",
        "category": "ranged",
        "level": 3,
        "blocks": {
            "single": "coffre_distance_lvl3_single",
            "master": "coffre_distance_lvl3_left",
            "slave": "coffre_distance_lvl3_right"
        }
    },
    {
        "base": "coffre_distance_lvl4",
        "category": "ranged",
        "level": 4,
        "blocks": {
            "single": "coffre_distance_lvl4_single",
            "master": "coffre_distance_lvl4_left",
            "slave": "coffre_distance_lvl4_right"
        }
    },
    {
        "base": "coffre_distance_lvl5",
        "category": "ranged",
        "level": 5,
        "blocks": {
            "single": "coffre_distance_lvl5_single",
            "master": "coffre_distance_lvl5_left",
            "slave": "coffre_distance_lvl5_right"
        }
    },
    {
        "base": "coffre_utilitaire_lvl1",
        "category": "misc",
        "level": 1,
        "blocks": {
            "single": "coffre_utilitaire_lvl1_single",
            "master": "coffre_utilitaire_lvl1_left",
            "slave": "coffre_utilitaire_lvl1_right"
        }
    },
    {
        "base": "coffre_utilitaire_lvl2",
        "category": "misc",
        "level": 2,
        "blocks": {
            "single": "coffre_utilitaire_lvl2_single",
            "master": "coffre_utilitaire_lvl2_left",
            "slave": "coffre_utilitaire_lvl2_right"
        }
    },
    {
        "base": "coffre_utilitaire_lvl3",
        "category": "misc",
        "level": 3,
        "blocks": {
            "single": "coffre_utilitaire_lvl3_single",
            "master": "coffre_utilitaire_lvl3_left",
            "slave": "coffre_utilitaire_lvl3_right"
        }
    },
    {
        "base": "coffre_utilitaire_lvl4",
        "category": "misc",
        "level": 4,
        "blocks": {
            "single": "coffre_utilitaire_lvl4_single",
            "master": "coffre_utilitaire_lvl4_left",
            "slave": "coffre_utilitaire_lvl4_right"
        }
    },
    {
        "base": "coffre_utilitaire_lvl5",
        "category": "misc",
        "level": 5,
        "blocks": {
            "single": "coffre_utilitaire_lvl5_single",
            "master": "coffre_utilitaire_lvl5_left",
            "slave": "coffre_utilitaire_lvl5_right"
        }
    },
    {
        "base": "cm_single",
        "category": "magic",
        "level": 1,
        "blocks": {
            "single": "cm_single",
            "master": "cm_left",
            "slave": "cm_right"
        }
    }
];
// Titre de l'interface (nameTag) : identique pour toutes les langues.
const CHEST_TITLES = {
    "sorter_chest_storage": "Coffre trieur",
    "coffre_armure_lvl1_storage": "Coffre Armure N1",
    "coffre_armure_lvl2_storage": "Coffre Armure N2",
    "coffre_armure_lvl3_storage": "Coffre Armure N3",
    "coffre_armure_lvl4_storage": "Coffre Armure N4",
    "coffre_armure_lvl5_storage": "Coffre Armure N5",
    "coffre_outils_lvl1_storage": "Coffre Outils N1",
    "coffre_outils_lvl2_storage": "Coffre Outils N2",
    "coffre_outils_lvl3_storage": "Coffre Outils N3",
    "coffre_outils_lvl4_storage": "Coffre Outils N4",
    "coffre_outils_lvl5_storage": "Coffre Outils N5",
    "coffre_arme_lvl1_storage": "Coffre Armes N1",
    "coffre_arme_lvl2_storage": "Coffre Armes N2",
    "coffre_arme_lvl3_storage": "Coffre Armes N3",
    "coffre_arme_lvl4_storage": "Coffre Armes N4",
    "coffre_arme_lvl5_storage": "Coffre Armes N5",
    "coffre_distance_lvl1_storage": "Coffre Distance N1",
    "coffre_distance_lvl2_storage": "Coffre Distance N2",
    "coffre_distance_lvl3_storage": "Coffre Distance N3",
    "coffre_distance_lvl4_storage": "Coffre Distance N4",
    "coffre_distance_lvl5_storage": "Coffre Distance N5",
    "coffre_utilitaire_lvl1_storage": "Coffre Utilitaire N1",
    "coffre_utilitaire_lvl2_storage": "Coffre Utilitaire N2",
    "coffre_utilitaire_lvl3_storage": "Coffre Utilitaire N3",
    "coffre_utilitaire_lvl4_storage": "Coffre Utilitaire N4",
    "coffre_utilitaire_lvl5_storage": "Coffre Utilitaire N5",
    "coffre_split_source_storage": "Coffre Éclateur (entrée)",
    "coffre_split_result_storage": "Coffre Éclateur (sortie)",
    "cm_single_storage": "Coffre Magique",
    "coffre_armure_lvl1_double_storage": "Grand Coffre Armure N1",
    "coffre_armure_lvl2_double_storage": "Grand Coffre Armure N2",
    "coffre_armure_lvl3_double_storage": "Grand Coffre Armure N3",
    "coffre_armure_lvl4_double_storage": "Grand Coffre Armure N4",
    "coffre_armure_lvl5_double_storage": "Grand Coffre Armure N5",
    "coffre_outils_lvl1_double_storage": "Grand Coffre Outils N1",
    "coffre_outils_lvl2_double_storage": "Grand Coffre Outils N2",
    "coffre_outils_lvl3_double_storage": "Grand Coffre Outils N3",
    "coffre_outils_lvl4_double_storage": "Grand Coffre Outils N4",
    "coffre_outils_lvl5_double_storage": "Grand Coffre Outils N5",
    "coffre_arme_lvl1_double_storage": "Grand Coffre Armes N1",
    "coffre_arme_lvl2_double_storage": "Grand Coffre Armes N2",
    "coffre_arme_lvl3_double_storage": "Grand Coffre Armes N3",
    "coffre_arme_lvl4_double_storage": "Grand Coffre Armes N4",
    "coffre_arme_lvl5_double_storage": "Grand Coffre Armes N5",
    "coffre_distance_lvl1_double_storage": "Grand Coffre Distance N1",
    "coffre_distance_lvl2_double_storage": "Grand Coffre Distance N2",
    "coffre_distance_lvl3_double_storage": "Grand Coffre Distance N3",
    "coffre_distance_lvl4_double_storage": "Grand Coffre Distance N4",
    "coffre_distance_lvl5_double_storage": "Grand Coffre Distance N5",
    "coffre_utilitaire_lvl1_double_storage": "Grand Coffre Utilitaire N1",
    "coffre_utilitaire_lvl2_double_storage": "Grand Coffre Utilitaire N2",
    "coffre_utilitaire_lvl3_double_storage": "Grand Coffre Utilitaire N3",
    "coffre_utilitaire_lvl4_double_storage": "Grand Coffre Utilitaire N4",
    "coffre_utilitaire_lvl5_double_storage": "Grand Coffre Utilitaire N5",
    "cm_single_double_storage": "Grand Coffre Magique",
    "armor_chest_1_storage": "Coffre Armure N1",
    "armor_chest_2_storage": "Coffre Armure N2",
    "armor_chest_3_storage": "Coffre Armure N3",
    "armor_chest_4_storage": "Coffre Armure N4",
    "armor_chest_5_storage": "Coffre Armure N5",
    "tools_chest_1_storage": "Coffre Outils N1",
    "tools_chest_2_storage": "Coffre Outils N2",
    "tools_chest_3_storage": "Coffre Outils N3",
    "tools_chest_4_storage": "Coffre Outils N4",
    "tools_chest_5_storage": "Coffre Outils N5",
    "weapons_chest_1_storage": "Coffre Armes N1",
    "weapons_chest_2_storage": "Coffre Armes N2",
    "weapons_chest_3_storage": "Coffre Armes N3",
    "weapons_chest_4_storage": "Coffre Armes N4",
    "weapons_chest_5_storage": "Coffre Armes N5",
    "ranged_chest_1_storage": "Coffre Distance N1",
    "ranged_chest_2_storage": "Coffre Distance N2",
    "ranged_chest_3_storage": "Coffre Distance N3",
    "ranged_chest_4_storage": "Coffre Distance N4",
    "ranged_chest_5_storage": "Coffre Distance N5",
    "misc_chest_1_storage": "Coffre Utilitaire N1",
    "misc_chest_2_storage": "Coffre Utilitaire N2",
    "misc_chest_3_storage": "Coffre Utilitaire N3",
    "misc_chest_4_storage": "Coffre Utilitaire N4",
    "misc_chest_5_storage": "Coffre Utilitaire N5",
    "receveur_storage": "Coffre Receveur"
};
// END GENERATED CHEST CATALOG
const chestTypes = new Map();
for (const entry of CHEST_CATALOG) {
    for (const [role, id] of Object.entries(entry.blocks)) chestTypes.set(`${NS}:${id}`, { ...entry, role });
    if (entry.base !== entry.blocks.single) chestTypes.set(`${NS}:${entry.base}`, { ...entry, role: undefined });
}
const chestInfo = (typeId) => chestTypes.get(typeId);
const catalogStorageTypes = new Set(CHEST_CATALOG.flatMap((entry) =>
    [`${NS}:${entry.base}_storage`, `${NS}:${entry.base}_double_storage`]));
const DOUBLE_SLOTS = 27; // emplacements apportés par chaque moitié : 0-26 = maître, 27-53 = esclave
// À false : plus d'assemblage, et les paires existantes redeviennent deux coffres simples
// (emplacements 0-26 -> gauche, 27-53 -> droite, sans perte).
const DOUBLE_ENABLED = true;
const chestKind = (typeId) => chestInfo(typeId) ? `${NS}:${chestInfo(typeId).base}` : typeId;
const singleItemFor = (typeId) => chestInfo(typeId) ? `${NS}:${chestInfo(typeId).blocks.single}` : typeId;
const halfOf = (block) => chestInfo(block?.typeId)?.role
    ?? ((chestInfo(block?.typeId) && block.permutation.getState(HALF_STATE)) || "single");
// Accepte un identifiant de bloc ou un bloc (un maître de double coffre porte l'entité de 54 slots).
function storageTypeFor(chest) {
    const typeId = typeof chest === "string" ? chest : chest.typeId;
    const role = typeof chest === "string" ? chestInfo(typeId)?.role : halfOf(chest);
    if (typeId === RECEIVER) return RECEIVER_STORAGE;
    return `${chestKind(typeId)}${role === "master" || role === "slave" ? "_double" : ""}_storage`;
}
// Les coffres du catalogue (catégories, niveaux, Coffre Magique) sont reconnus par CHEST_CATALOG ; ces expressions
// ne couvrent que les coffres techniques et les anciens identifiants conservés pour la migration.
const STORAGE_ID = /^ktl73_bib_mag:([a-z]+_chest(_[1-5])?|coffre_split_(source|result))_storage$/;
const isStorage = (entity) => catalogStorageTypes.has(entity.typeId) || entity.typeId === RECEIVER_STORAGE
    || entity.typeId === LEGACY_STORAGE || STORAGE_ID.test(entity.typeId);
const storageQuery = (extra) => ({ families: [FAMILY], ...extra });
const OPEN_STATE = `${NS}:open`;
const SORTER = `${NS}:sorter_chest`;
const REMOVED_MULTI = `${NS}:multi_chest`; // coffre supprimé : conservé seulement pour vider les mondes existants
const SPLIT_SOURCE = `${NS}:coffre_split_source`;
const SPLIT_RESULT = `${NS}:coffre_split_result`;
const SPLIT_TRIGGER = `${NS}:split_trigger`;
const CHEST_ID = /^ktl73_bib_mag:(sorter_chest|(armor|tools|weapons|ranged|misc)_chest_[1-5]|coffre_split_(source|result))$/;
const LEGACY_CHEST = /^ktl73_bib_mag:(armor|tools|weapons|ranged|misc)_chest_([1-5])$/;
const CUBE_FAMILIES = { armor: "armure", tools: "outils", weapons: "arme", ranged: "distance", misc: "utilitaire" };
const currentChestType = (typeId) => {
    const legacy = typeId.match(LEGACY_CHEST);
    return legacy ? `${NS}:coffre_${CUBE_FAMILIES[legacy[1]]}_lvl${legacy[2]}` : typeId;
};

// Réglages
const LEVER_RADIUS = 3; // distance max levier -> coffre trieur
const SORT_RADIUS = 32; // distance max coffre trieur -> coffres de destination
const SORT_OPEN_TICKS = 60; // durée d'ouverture du couvercle du trieur après un tri
const IDLE_TICKS = 300; // le couvercle reste ouvert tant que le joueur ne bouge pas, au plus ce délai après la dernière activité
const OPEN_GRACE_TICKS = 20; // délai avant de surveiller le joueur (le temps que l'interface s'ouvre)
const MOVE_EPSILON = 0.3; // déplacement (blocs) qui signifie que le joueur a quitté l'interface
const TURN_EPSILON = 3; // rotation de la vue (degrés) qui signifie que le joueur a quitté l'interface
const SNEAK_RADIUS = 8; // rayon autour d'un joueur accroupi où les entités de stockage deviennent non ciblables
const AIM_RANGE = 8; // distance de visée suivie pour placer la boîte de clic d'un grand coffre
const HITS_BY_HAND = 5; // coups pour casser un coffre à mains nues / avec un outil quelconque
const HITS_BY_AXE = 2; // coups avec une hache
const HIT_WINDOW = 30; // ticks max entre deux coups pour que la progression continue
const RELAY_RADIUS = 16; // distance max bloc déclencheur -> coffre éclateur d'entrée
const HOPPER_TICKS = 8; // cadence d'un entonnoir vanilla : 1 objet toutes les 8 ticks
const MAX_LEVEL = 5;
const DIMENSIONS = ["overworld", "nether", "the_end"];

// A = Armor, T = Tools, W = Weapons, R = Ranged, M = Misc
const FAMILY_PREFIX = { A: "armor", T: "tools", W: "weapons", R: "ranged", M: "misc" };

const flattened = new Map(); // id d'entité -> entité dont la boîte de ciblage est réduite (joueur accroupi)
const lids = new Map(); // clé du bloc -> { dimension, location, closeAt }
const breakProgress = new Map(); // id d'entité -> { hits, last }
const noPair = new Set(); // clés des blocs posés par un joueur accroupi : ils restent simples
const pendingBreaks = new Set();

const isChestType = (typeId) => !!chestInfo(typeId) || typeId === RECEIVER
    || (typeof typeId === "string" && CHEST_ID.test(typeId));
const keyOf = (block) => `${block.dimension.id}|${block.x}|${block.y}|${block.z}`;
const centerOf = (block) => ({ x: block.x + 0.5, y: block.y + 0.5, z: block.z + 0.5 });
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

function cellOf(entity) {
    const { x, y, z } = entity.location;
    return entity.dimension.getBlock({ x: Math.floor(x), y: Math.floor(y + 0.25), z: Math.floor(z) });
}

/** Bloc propriétaire de l'entité : l'entité d'un grand coffre posée sur l'esclave appartient au maître. */
function blockOf(entity) {
    try {
        const block = cellOf(entity);
        if (block && halfOf(block) === "slave" && entity.typeId.endsWith("_double_storage")) {
            const master = partnerOf(block);
            if (master && halfOf(master) === "master") return master;
        }
        return block;
    } catch {
        return undefined;
    }
}

function containerOf(entity) {
    return entity.getComponent("minecraft:inventory")?.container;
}

// ---------------------------------------------------------------- Entité de stockage
function storageOf(block) {
    const found = block.dimension.getEntities(storageQuery({ location: centerOf(block), maxDistance: 1.8 }));
    return found.filter((e) => {
        const owner = blockOf(e);
        return owner?.x === block.x && owner.y === block.y && owner.z === block.z;
    });
}

function moveContents(from, to, block) {
    const source = containerOf(from);
    const target = containerOf(to);
    if (!source || !target) throw new Error(`[${NS}] inventory missing during migration at ${keyOf(block)}`);
    let overflow = 0;
    for (let i = 0; i < source.size; i++) {
        const item = source.getItem(i);
        if (!item) continue;
        const rest = target.addItem(item);
        if (rest) {
            block.dimension.spawnItem(rest, { x: block.x + 0.5, y: block.y + 1.1, z: block.z + 0.5 });
            overflow += rest.amount;
        }
        source.setItem(i, undefined);
    }
    if (overflow > 0) console.warn(`[${NS}] migration ${keyOf(block)}: ${overflow} surplus item(s) dropped above the chest (inventory full).`);
}

const prepared = new Set(); // entités dont la boîte de ciblage a été (ré)initialisée pendant cette session

function ensureStorage(block) {
    if (!block?.isValid || !isChestType(block.typeId)) return;
    const currentType = currentChestType(block.typeId);
    if (currentType !== block.typeId) {
        block.setPermutation(BlockPermutation.resolve(currentType, {
            "minecraft:cardinal_direction": block.permutation.getState("minecraft:cardinal_direction"),
            [OPEN_STATE]: block.permutation.getState(OPEN_STATE),
        }));
    }
    // Les identifiants historiques et leur état half restent lisibles dans les anciens mondes.
    const info = chestInfo(block.typeId);
    if (info && block.typeId !== `${NS}:${info.blocks[halfOf(block)]}`) setHalf(block, halfOf(block));
    const role = settleDouble(block);
    if (role === "slave") {
        absorbStrays(block);
        return;
    }
    const wanted = storageTypeFor(block);
    const existing = storageOf(block);
    const expectedSlots = role === "master" ? DOUBLE_SLOTS * 2
        : info || block.typeId === RECEIVER || block.typeId === SPLIT_SOURCE || block.typeId === SPLIT_RESULT ? 27 : 54;
    let main = existing.find((e) => e.typeId === wanted && containerOf(e)?.size === expectedSlots);
    if (!main) {
        main = block.dimension.spawnEntity(wanted, { x: block.x + 0.5, y: block.y, z: block.z + 0.5 });
        if (containerOf(main)?.size !== expectedSlots) {
            main.remove();
            throw new Error(`[${NS}] ${wanted} must have ${expectedSlots} slots. Update the BP; existing inventories are kept.`);
        }
        if (role === "master") main.setRotation({ x: 0, y: 0 }); // zone de clic alignée sur les axes du monde
    }
    if (role === "master") {
        // L'entité se tient au centre de l'une des deux moitiés (celle que le joueur regarde) ;
        // une entité d'une version précédente (ancrée sur la frontière ou à l'arrière) est recentrée.
        const slave = partnerOf(block);
        if (!isCellCenter(main.location, block) && !(slave && isCellCenter(main.location, slave))) {
            main.teleport({ x: block.x + 0.5, y: block.y, z: block.z + 0.5 });
        }
    }
    // Entités créées par une ancienne version : on réinitialise leur boîte de ciblage une fois.
    if (!prepared.has(main.id) && !flattened.has(main.id)) {
        prepared.add(main.id);
        main.triggerEvent(`${NS}:targetable`);
    }
    // Titre de l'interface du coffre : nameTag fixe (le nom d'entité traduit s'affiche « inconnu » en jeu).
    const title = CHEST_TITLES[main.typeId.replace(`${NS}:`, "")];
    if (title && main.nameTag !== title) main.nameTag = title;
    // Doublons ou ancien type d'entité : on fusionne leur contenu dans l'entité attendue.
    for (const other of existing) {
        if (other.id === main.id) continue;
        moveContents(other, main, block);
        other.remove();
    }
}

// ---------------------------------------------------------------- Double coffre
// Deux Coffres Magiques identiques, même orientation, posés côte à côte, forment un double coffre :
// - l'esclave est toujours à -1 bloc du maître sur l'axe latéral (x si le coffre regarde au nord/sud, z sinon) ;
// - le maître porte l'entité de 54 slots ; sa boîte de clic (0,99) se place sur la moitié visée par le joueur ;
// - l'esclave n'a aucune entité : le moniteur, le trieur et l'interface ne voient qu'un seul coffre.
const facingOf = (block) => block.permutation.getState("minecraft:cardinal_direction");
const axisOf = (block) => (facingOf(block) === "east" || facingOf(block) === "west" ? "z" : "x");

function sideBlock(block, step) {
    const axis = axisOf(block);
    try {
        return block.dimension.getBlock({ x: block.x + (axis === "x" ? step : 0), y: block.y, z: block.z + (axis === "z" ? step : 0) });
    } catch {
        return undefined; // chunk voisin non chargé
    }
}

const partnerOf = (block) => sideBlock(block, halfOf(block) === "master" ? -1 : 1);

function isHalfOf(other, block, role) {
    return !!other?.isValid && chestKind(other.typeId) === chestKind(block.typeId)
        && halfOf(other) === role && facingOf(other) === facingOf(block);
}

function monitorStorage(block) {
    if (!block?.isValid || !chestInfo(block.typeId)) return undefined;
    ensureStorage(block);
    if (!block.isValid) return undefined;
    // Un coffre simple (non assemblé) est lu directement ; un double l'est une seule fois, via son maître.
    if (halfOf(block) === "single") return block;
    if (!DOUBLE_ENABLED) return undefined;
    const master = halfOf(block) === "slave" ? partnerOf(block) : block;
    return master && halfOf(master) === "master" && isHalfOf(partnerOf(master), master, "slave")
        ? master : undefined;
}

const isCellCenter = (location, block) =>
    Math.abs(location.x - block.x - 0.5) < 0.001 && Math.abs(location.z - block.z - 0.5) < 0.001;

/**
 * Grand coffre : la boîte de clic (0,99, comme un coffre simple) ne déborde jamais du coffre. Elle suit
 * la moitié visée par le joueur : l'entité est déplacée au centre de cette moitié avant le clic.
 */
function followAim(player) {
    let hit;
    try {
        hit = player.getBlockFromViewDirection({ maxDistance: AIM_RANGE })?.block;
    } catch {
        return;
    }
    const half = halfOf(hit);
    if (half !== "master" && half !== "slave") return;
    const master = half === "master" ? hit : partnerOf(hit);
    if (halfOf(master) !== "master" || !isHalfOf(partnerOf(master), master, "slave")) return;
    const entity = storageOf(master).find((e) => e.typeId === storageTypeFor(master));
    if (!entity || isCellCenter(entity.location, hit)) return;
    entity.teleport({ x: hit.x + 0.5, y: entity.location.y, z: hit.z + 0.5 });
}

function setHalf(block, half) {
    const info = chestInfo(block.typeId);
    if (info) {
        const typeId = `${NS}:${info.blocks[half]}`;
        if (block.typeId !== typeId) block.setPermutation(BlockPermutation.resolve(typeId, {
            "minecraft:cardinal_direction": facingOf(block),
            [OPEN_STATE]: block.permutation.getState(OPEN_STATE),
        }));
        return;
    }
}

/** Vérifie que la paire est toujours complète ; sinon la moitié restante redevient un coffre simple. */
function settleDouble(block) {
    const half = halfOf(block);
    if (half === "single") return half;
    const partner = partnerOf(block);
    const expected = half === "master" ? "slave" : "master";
    if (partner === undefined) return half; // voisin non chargé : on ne touche à rien
    if (!DOUBLE_ENABLED && isHalfOf(partner, block, expected)) {
        splitDouble(half === "master" ? block : partner);
        return "single";
    }
    if (isHalfOf(partner, block, expected)) return half;
    if (half === "master") {
        // Esclave disparu (commande, ...) : sa part de l'inventaire tombe au sol, comme si on l'avait cassé.
        for (const entity of storageOf(block)) {
            if (entity.typeId === storageTypeFor(block)) spillSlots(entity, DOUBLE_SLOTS, DOUBLE_SLOTS * 2, centerOf(partner));
        }
    }
    setHalf(block, "single");
    return "single";
}

/** Une entité restée sur l'esclave (ancienne version, commande) rend son contenu au maître. */
function absorbStrays(slave) {
    const strays = storageOf(slave);
    if (strays.length === 0) return;
    const master = partnerOf(slave);
    ensureStorage(master);
    const target = storageOf(master).find((e) => e.typeId === storageTypeFor(master));
    for (const stray of strays) {
        if (target) moveContents(stray, target, slave);
        else spillContents(stray, centerOf(slave));
        stray.remove();
    }
}

function spillSlots(entity, from, to, at) {
    const container = containerOf(entity);
    if (!container) return;
    for (let i = from; i < Math.min(to, container.size); i++) {
        const item = container.getItem(i);
        if (!item) continue;
        entity.dimension.spawnItem(item, at);
        container.setItem(i, undefined);
    }
}

/** Sépare une paire complète en deux coffres simples ; la part de l'esclave (27-53) va dans son propre stockage. */
function splitDouble(master) {
    const slave = partnerOf(master);
    const entity = storageOf(master).find((e) => e.typeId === storageTypeFor(master));
    lids.delete(keyOf(master));
    setHalf(master, "single");
    setHalf(slave, "single");
    if (!entity) return;
    ensureStorage(slave);
    const target = storageOf(slave).find((e) => e.typeId === storageTypeFor(slave));
    const source = containerOf(entity);
    const container = target && containerOf(target);
    for (let i = DOUBLE_SLOTS; i < Math.min(DOUBLE_SLOTS * 2, source?.size ?? 0); i++) {
        const item = source.getItem(i);
        if (!item) continue;
        const rest = container ? container.addItem(item) : item;
        if (rest) entity.dimension.spawnItem(rest, { x: slave.x + 0.5, y: slave.y + 1.1, z: slave.z + 0.5 });
        source.setItem(i, undefined);
    }
    // Le reste (0-26) rejoint le stockage simple du maître dans ensureStorage(master).
}

/** Assemble le coffre qui vient d'être posé avec un voisin identique, s'il y en a un de libre. */
function tryPair(block) {
    if (!DOUBLE_ENABLED) return;
    if (!block?.isValid || !chestInfo(block.typeId) || halfOf(block) !== "single") return;
    for (const step of [1, -1]) {
        const other = sideBlock(block, step);
        if (!isHalfOf(other, block, "single")) continue;
        const [master, slave] = step === 1 ? [other, block] : [block, other];
        lids.delete(keyOf(master));
        lids.delete(keyOf(slave));
        setHalf(master, "master");
        setHalf(slave, "slave");
        ensureStorage(master); // contenu du coffre simple du maître -> nouvelle entité de 54 slots
        ensureStorage(slave); // contenu du coffre simple de l'esclave -> même entité
        return;
    }
}

/** Casse une moitié d'un double coffre : sa part tombe au sol, l'autre moitié redevient un coffre simple. */
function breakHalf(entity, master, broken, player) {
    const slave = partnerOf(master);
    const brokenIsMaster = broken.x === master.x && broken.z === master.z;
    const survivor = brokenIsMaster ? slave : master;
    const at = centerOf(broken);
    spillSlots(entity, brokenIsMaster ? 0 : DOUBLE_SLOTS, brokenIsMaster ? DOUBLE_SLOTS : DOUBLE_SLOTS * 2, at);
    if (player?.getGameMode() !== GameMode.Creative) entity.dimension.spawnItem(new ItemStack(singleItemFor(broken.typeId), 1), at);
    lids.delete(keyOf(master));
    breakProgress.delete(entity.id);
    broken.dimension.playSound("dig.wood", at);
    setHalf(survivor, "single");
    broken.setType("minecraft:air");
    ensureStorage(survivor);
    const single = storageOf(survivor).find((e) => e.typeId === storageTypeFor(survivor));
    if (entity.isValid) {
        if (single) moveContents(entity, single, survivor);
        else spillContents(entity, centerOf(survivor));
        entity.remove();
    }
    if (survivor.isValid) closeLid(survivor);
}

function removeMultiChest(block) {
    if (!block?.isValid || block.typeId !== REMOVED_MULTI) return;
    const at = centerOf(block);
    for (const entity of storageOf(block)) {
        spillContents(entity, at);
        entity.remove();
    }
    lids.delete(keyOf(block));
    block.setType("minecraft:air");
}

function spillContents(entity, at) {
    const container = containerOf(entity);
    if (!container) return;
    for (let i = 0; i < container.size; i++) {
        const item = container.getItem(i);
        if (item) {
            entity.dimension.spawnItem(item, at);
            container.setItem(i, undefined);
        }
    }
}

function removeChest(entity, player, aimedBlock) {
    const block = blockOf(entity);
    if (block && halfOf(block) === "master" && isHalfOf(partnerOf(block), block, "slave")) {
        // Une seule entité couvre les deux moitiés : le bloc visé par le joueur dit laquelle casser.
        let aimed = aimedBlock;
        try {
            aimed ??= player?.getBlockFromViewDirection?.({ maxDistance: 8 })?.block;
        } catch {
            aimed = undefined;
        }
        const slave = partnerOf(block);
        const broken = aimed && aimed.x === slave.x && aimed.y === slave.y && aimed.z === slave.z ? slave : block;
        breakHalf(entity, block, broken, player);
        return;
    }
    const at = block ? centerOf(block) : entity.location;
    spillContents(entity, at);
    if (block && isChestType(block.typeId)) {
        if (player.getGameMode() !== GameMode.Creative) {
            entity.dimension.spawnItem(new ItemStack(singleItemFor(block.typeId), 1), at);
        }
        lids.delete(keyOf(block));
        block.dimension.playSound("dig.wood", at);
        block.setType("minecraft:air");
    }
    breakProgress.delete(entity.id);
    entity.remove();
}

// ---------------------------------------------------------------- Couvercle
function setOpen(block, open) {
    // Les deux moitiés d'un double coffre s'ouvrent et se ferment ensemble.
    const partner = halfOf(block) === "single" ? undefined : partnerOf(block);
    if (partner && partner.permutation.getState(OPEN_STATE) !== open && isHalfOf(partner, block, halfOf(block) === "master" ? "slave" : "master")) {
        partner.setPermutation(partner.permutation.withState(OPEN_STATE, open));
    }
    if (block.permutation.getState(OPEN_STATE) === open) return false;
    block.setPermutation(block.permutation.withState(OPEN_STATE, open));
    return true;
}

const poseOf = (player) => ({ ...player.location, rotation: player.getRotation() });

function hasMoved(player, pose) {
    const { x, y, z } = player.location;
    const r = player.getRotation();
    return Math.hypot(x - pose.x, y - pose.y, z - pose.z) > MOVE_EPSILON
        || Math.abs(r.x - pose.rotation.x) > TURN_EPSILON
        || Math.abs(((r.y - pose.rotation.y + 540) % 360) - 180) > TURN_EPSILON;
}

function signatureOf(block) {
    const container = storageOf(block).map(containerOf).find(Boolean);
    if (!container) return "";
    const parts = [];
    for (let i = 0; i < container.size; i++) {
        const item = container.getItem(i);
        if (item) parts.push(`${i}:${item.typeId}:${item.amount}`);
    }
    return parts.join("|");
}

// L'API ne signale pas la fermeture de l'inventaire : tant que le joueur reste immobile (l'interface fige la vue),
// on considère que le coffre est ouvert.
function keepOpen(block, player) {
    const now = system.currentTick;
    const key = keyOf(block);
    const lid = lids.get(key) ?? { dimension: block.dimension, location: block.location };
    lid.since = now;
    lid.closeAt = now + (player ? IDLE_TICKS : SORT_OPEN_TICKS);
    lid.playerId = player?.id;
    lid.pose = undefined;
    lid.signature = undefined;
    lids.set(key, lid);
    if (setOpen(block, true)) block.dimension.playSound("random.chestopen", centerOf(block));
}

function closeLid(block) {
    if (setOpen(block, false)) block.dimension.playSound("random.chestclosed", centerOf(block));
}

function shouldClose(lid, block, now) {
    if (now >= lid.closeAt) return true;
    if (!lid.playerId || now - lid.since < OPEN_GRACE_TICKS) return false;
    const player = world.getAllPlayers().find((p) => p.id === lid.playerId);
    if (!player?.isValid || player.dimension.id !== lid.dimension.id) return true;
    if (!lid.pose) {
        lid.pose = poseOf(player);
        lid.signature = signatureOf(block);
        return false;
    }
    if (hasMoved(player, lid.pose)) return true;
    const signature = signatureOf(block);
    if (signature !== lid.signature) {
        lid.signature = signature;
        lid.closeAt = now + IDLE_TICKS;
    }
    return false;
}

// ---------------------------------------------------------------- Classement des livres
function readEnchantments(item) {
    const comp = item.getComponent("minecraft:enchantable");
    if (!comp) return [];
    return comp.getEnchantments().map((e) => ({ id: e.type.id.replace(/^minecraft:/, ""), level: e.level }));
}

/** Retourne l'identifiant du bloc coffre de destination d'un livre, ou undefined. */
function destinationFor(book) {
    const enchants = readEnchantments(book);
    if (enchants.length === 0) return undefined;
    const family = bookFamily(enchants);
    const level = Math.max(...enchants.map((enchantment) => enchantment.level));
    const chestLevel = Math.min(Math.max(level, 1), MAX_LEVEL);
    return `${NS}:coffre_${CUBE_FAMILIES[FAMILY_PREFIX[family]]}_lvl${chestLevel}`;
}

function store(candidates, item) {
    let rest = item;
    for (const target of candidates) {
        const container = target.isValid ? containerOf(target) : undefined;
        if (!container) continue;
        rest = container.addItem(rest);
        if (!rest) return undefined;
    }
    return rest;
}

const say = (player, key, ...args) => player?.sendMessage(tr(key, ...args));

function sortBooks(sorter, sorterBlock, player) {
    const source = containerOf(sorter);
    if (!source) return;
    keepOpen(sorterBlock, undefined);

    const destinations = new Map();
    const seen = new Set();
    const nearby = sorter.dimension.getEntities(storageQuery({ location: sorter.location, maxDistance: SORT_RADIUS }));
    for (const entity of nearby) {
        if (entity.id === sorter.id) continue;
        const block = blockOf(entity);
        if (!block || block.typeId === SORTER || !isChestType(block.typeId)) continue;
        ensureStorage(block);
        const destination = chestKind(currentChestType(block.typeId));
        if (halfOf(block) === "slave") continue;
        const storage = storageOf(block).find((entry) => entry.typeId === storageTypeFor(block));
        if (!storage || seen.has(storage.id)) continue;
        seen.add(storage.id);
        if (!destinations.has(destination)) destinations.set(destination, []);
        destinations.get(destination).push(storage);
    }
    for (const list of destinations.values()) {
        list.sort((a, b) => dist(a.location, sorter.location) - dist(b.location, sorter.location));
    }

    let books = 0;
    let stored = 0;
    for (let i = 0; i < source.size; i++) {
        const item = source.getItem(i);
        if (!item || item.typeId !== "minecraft:enchanted_book") continue;
        books++;
        const candidates = destinations.get(destinationFor(item));
        if (!candidates) continue;
        const rest = store(candidates, item);
        source.setItem(i, rest);
        if (!rest) stored++;
    }

    if (books === 0) say(player, "sort.empty");
    else if (destinations.size === 0) say(player, "sort.nochest", SORT_RADIUS);
    else say(player, "sort.done", stored, books - stored);
    if (stored > 0) sorter.dimension.playSound("random.orb", sorter.location);
}

// ---------------------------------------------------------------- Événements
system.beforeEvents.startup.subscribe(({ blockComponentRegistry }) => {
    blockComponentRegistry.registerCustomComponent(`${NS}:chest`, {
        // Accroupi, le joueur pose un coffre simple à côté d'un autre sans les assembler (comme en vanilla).
        beforeOnPlayerPlace(event) {
            if (event.player?.isSneaking) noPair.add(keyOf(event.block));
        },
        onPlace(event) {
            const key = keyOf(event.block);
            // Un simple changement d'état (couvercle, moitié) déclenche aussi onPlace : seul un vrai placement assemble.
            const placed = chestKind(event.previousBlock?.type?.id) !== chestKind(event.block.typeId);
            system.run(() => {
                const sneaking = noPair.delete(key);
                removeMultiChest(event.block);
                if (placed && !sneaking) tryPair(event.block);
                ensureStorage(event.block);
            });
        },
        onTick(event) {
            const block = event.block;
            system.run(() => {
                if (!block.isValid) return;
                removeMultiChest(block);
                ensureStorage(block);
                // Filet de sécurité : couvercle resté ouvert (rechargement du monde, ...). Le couvercle d'un double
                // coffre est suivi sur le maître.
                const owner = halfOf(block) === "slave" ? partnerOf(block) : block;
                if (block.permutation.getState(OPEN_STATE) === true && owner && !lids.has(keyOf(owner))) closeLid(block);
            });
        },
    });
});

// Fermeture des couvercles : indépendante des ticks de bloc.
system.runInterval(() => {
    const now = system.currentTick;
    for (const [key, lid] of lids) {
        try {
            const block = lid.dimension.getBlock(lid.location);
            if (!block || !isChestType(block.typeId)) {
                lids.delete(key);
            } else if (shouldClose(lid, block, now)) {
                lids.delete(key);
                closeLid(block);
            }
        } catch {
            // chunk déchargé : le filet de sécurité d'onTick fermera le couvercle
            lids.delete(key);
        }
    }
}, 5);

function onChestInteract(target, player) {
    if (!isStorage(target)) return;
    system.run(() => {
        try {
            const block = target.isValid ? blockOf(target) : undefined;
            if (block && isChestType(block.typeId)) keepOpen(block, player);
        } catch (error) {
            console.warn(`[${NS}] cannot open the lid: ${error}`);
        }
    });
}

// Les deux événements sont écoutés : l'interface du coffre peut consommer l'interaction avant l'événement "after".
world.beforeEvents.playerInteractWithEntity.subscribe((event) => {
    const { target, player } = event;
    if (!isStorage(target)) return;
    const block = blockOf(target);
    const owner = block && halfOf(block) === "slave" ? partnerOf(block) : block;
    if (owner && isChestType(owner.typeId)
        && (target.typeId !== storageTypeFor(owner)
            || (halfOf(owner) === "master" && containerOf(target)?.size !== DOUBLE_SLOTS * 2))) {
        event.cancel = true;
        system.run(() => {
            try {
                ensureStorage(block);
                say(player, "msg.storage_refreshed");
            } catch (error) {
                console.warn(`[${NS}] cannot repair the storage: ${error}`);
                say(player, "msg.storage_incompatible");
            }
        });
        return;
    }
    onChestInteract(target, player);
});
world.afterEvents.playerInteractWithEntity.subscribe(({ target, player }) => onChestInteract(target, player));

// Si le client vise le bloc plutôt que l'entité, utiliser le même chemin de restitution.
world.beforeEvents.playerBreakBlock.subscribe((event) => {
    const { block, player } = event;
    if (!isChestType(block.typeId)) return;
    event.cancel = true;
    const key = keyOf(block);
    if (pendingBreaks.has(key)) return;
    pendingBreaks.add(key);
    const { dimension, location, typeId } = block;
    system.run(() => {
        try {
            const broken = dimension.getBlock(location);
            if (!broken?.isValid || broken.typeId !== typeId) return;
            ensureStorage(broken);
            const owner = halfOf(broken) === "slave" ? partnerOf(broken) : broken;
            const entity = owner && storageOf(owner).find((entry) => entry.typeId === storageTypeFor(owner));
            if (!entity) throw new Error(`storage missing at ${key}`);
            removeChest(entity, player, broken);
        } catch (error) {
            console.warn(`[${NS}] cannot remove the chest: ${error}`);
            say(player, "msg.break_failed");
        } finally {
            pendingBreaks.delete(key);
        }
    });
});

// Joueur accroupi : l'entité de stockage devient minuscule pour que le clic atteigne le bloc (pose d'un bloc contre le coffre).
system.runInterval(() => {
    const wanted = new Map();
    for (const player of world.getAllPlayers()) {
        if (!player.isSneaking) continue;
        for (const entity of player.dimension.getEntities(storageQuery({ location: player.location, maxDistance: SNEAK_RADIUS }))) {
            wanted.set(entity.id, entity);
        }
    }
    for (const [id, entity] of wanted) {
        if (flattened.has(id)) continue;
        flattened.set(id, entity);
        entity.triggerEvent(`${NS}:untargetable`);
    }
    for (const [id, entity] of flattened) {
        if (wanted.has(id)) continue;
        flattened.delete(id);
        if (entity.isValid) entity.triggerEvent(`${NS}:targetable`);
    }
    if (!DOUBLE_ENABLED) return;
    for (const player of world.getAllPlayers()) {
        if (!player.isSneaking) followAim(player);
    }
}, 2);

// Casser le coffre en le frappant : 1 coup en créatif, 2 avec une hache, 5 sinon.
function hitsNeeded(player) {
    if (player.getGameMode() === GameMode.Creative) return 1;
    const held = player.getComponent("minecraft:equippable")?.getEquipment("Mainhand");
    return held?.hasTag("minecraft:is_axe") ? HITS_BY_AXE : HITS_BY_HAND;
}

function hitChest(player, entity) {
    if (!entity.isValid) return;
    const needed = hitsNeeded(player);
    const previous = breakProgress.get(entity.id);
    const hits = previous && system.currentTick - previous.last <= HIT_WINDOW ? previous.hits + 1 : 1;
    entity.dimension.playSound("dig.wood", entity.location);
    if (hits >= needed) {
        removeChest(entity, player);
        return;
    }
    breakProgress.set(entity.id, { hits, last: system.currentTick });
    player.onScreenDisplay.setActionBar(`§6${"■".repeat(hits)}§8${"■".repeat(needed - hits)}`);
}

world.afterEvents.entityHitEntity.subscribe(({ damagingEntity, hitEntity }) => {
    if (damagingEntity.typeId === "minecraft:player" && isStorage(hitEntity)) hitChest(damagingEntity, hitEntity);
});

// L'entité reste en vie quoi qu'il arrive ; seul hitChest peut la retirer.
world.afterEvents.entityHurt.subscribe(({ hurtEntity }) => {
    if (hurtEntity.isValid && isStorage(hurtEntity)) hurtEntity.getComponent("minecraft:health")?.resetToMaxValue();
});

function nearestChest(dimension, center, typeId, radius) {
    let best;
    for (const entity of dimension.getEntities(storageQuery({ location: center, maxDistance: radius }))) {
        const chest = blockOf(entity);
        if (chest?.typeId !== typeId) continue;
        const d = dist(entity.location, center);
        if (!best || d < best.d) best = { entity, chest, d };
    }
    return best;
}

function triggerSortNear(block, player) {
    const best = nearestChest(block.dimension, centerOf(block), SORTER, LEVER_RADIUS);
    if (best) sortBooks(best.entity, best.chest, player);
}

// ---------------------------------------------------------------- Éclatement des livres multi-enchantements
function splitBooks(source, sourceBlock, player) {
    const input = containerOf(source);
    if (!input) return;
    keepOpen(sourceBlock, undefined);

    const outputs = sourceBlock.dimension
        .getEntities(storageQuery({ location: source.location, maxDistance: SORT_RADIUS }))
        .filter((e) => blockOf(e)?.typeId === SPLIT_RESULT)
        .sort((a, b) => dist(a.location, source.location) - dist(b.location, source.location));
    const containers = outputs.map(containerOf).filter(Boolean);

    let books = 0;
    let created = 0;
    let blocked = 0;
    for (let i = 0; i < input.size; i++) {
        const item = input.getItem(i);
        if (!item || item.typeId !== "minecraft:enchanted_book") continue;
        books++;
        let enchants = [];
        try {
            enchants = item.getComponent("minecraft:enchantable")?.getEnchantments() ?? [];
        } catch {
            enchants = [];
        }
        if (enchants.length === 0) continue;
        // Les livres enchantés ne s'empilent pas : il faut un emplacement libre par livre créé.
        const room = containers.reduce((sum, c) => sum + c.emptySlotsCount, 0);
        if (containers.length === 0 || room < enchants.length) {
            blocked++;
            continue;
        }
        for (const { type, level } of enchants) {
            const single = new ItemStack("minecraft:enchanted_book", 1);
            single.getComponent("minecraft:enchantable").addEnchantment({ type, level });
            for (const container of containers) {
                if (!container.addItem(single)) break;
            }
            created++;
        }
        input.setItem(i, undefined);
    }

    if (books === 0) say(player, "split.empty");
    else if (containers.length === 0) say(player, "split.noresult", SORT_RADIUS);
    else {
        if (created > 0) say(player, "split.done", books - blocked, created);
        if (blocked > 0) say(player, "split.full", blocked);
    }
    if (created > 0) source.dimension.playSound("random.orb", source.location);
}

function triggerSplitNear(block, player) {
    const best = nearestChest(block.dimension, centerOf(block), SPLIT_SOURCE, LEVER_RADIUS);
    if (best) splitBooks(best.entity, best.chest, player);
}

const NEIGHBORS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];

// Bloc déclencheur : un levier collé à ce bloc éclate le coffre d'entrée le plus proche (jusqu'à RELAY_RADIUS blocs).
function triggerRelaysNear(lever, player) {
    for (const [dx, dy, dz] of NEIGHBORS) {
        const neighbor = lever.dimension.getBlock({ x: lever.x + dx, y: lever.y + dy, z: lever.z + dz });
        if (neighbor?.typeId !== SPLIT_TRIGGER) continue;
        const best = nearestChest(lever.dimension, centerOf(neighbor), SPLIT_SOURCE, RELAY_RADIUS);
        if (best) splitBooks(best.entity, best.chest, player);
    }
}

function onLever(block, player) {
    triggerSortNear(block, player);
    triggerSplitNear(block, player);
    triggerRelaysNear(block, player);
}

world.afterEvents.leverAction.subscribe(({ block, player }) => onLever(block, player));

// Consoles 3D (moniteurs) : remplacent le levier, avec les mêmes rayons et les mêmes actions.
// Le levier vanilla reste fonctionnel pour les mondes existants. Le Super Moniteur (menu) est géré par monitor.js.
const CONSOLE_ACTIONS = {
    [`${NS}:moniteur_trieur`]: triggerSortNear,
    [`${NS}:moniteur_dispatcheur`]: (block, player) => {
        triggerSplitNear(block, player);
        triggerRelaysNear(block, player);
    },
};
const CONSOLE_DEBOUNCE_TICKS = 5; // un clic peut produire deux événements d'interaction (une par main)
const consoleClicks = new Map(); // id du joueur -> tick du dernier déclenchement

function useConsole(block, player) {
    if (!block?.isValid || !player?.isValid || player.isSneaking) return;
    const action = CONSOLE_ACTIONS[block.typeId];
    const last = consoleClicks.get(player.id);
    if (!action || (last !== undefined && system.currentTick - last < CONSOLE_DEBOUNCE_TICKS)) return;
    consoleClicks.set(player.id, system.currentTick);
    system.run(() => {
        if (!block.isValid || !player.isValid) return;
        block.dimension.playSound("random.click", centerOf(block));
        action(block, player);
    });
}

system.beforeEvents.startup.subscribe(({ blockComponentRegistry }) => {
    blockComponentRegistry.registerCustomComponent(`${NS}:console`, {
        onPlayerInteract: ({ block, player }) => useConsole(block, player),
    });
});

// Équivalent du levier pour les commandes / command blocks : /scriptevent ktl73_bib_mag:sort <x> <y> <z>
// (déclenche le tri ET l'éclatement des coffres proches de ce point)
system.afterEvents.scriptEventReceive.subscribe(({ id, message, sourceBlock, sourceEntity }) => {
    if (id !== `${NS}:sort`) return;
    const dimension = (sourceBlock ?? sourceEntity)?.dimension ?? world.getDimension("overworld");
    const [x, y, z] = message.trim().split(/\s+/).map(Number);
    const block = [x, y, z].every(Number.isFinite) ? dimension.getBlock({ x, y, z }) : sourceBlock;
    if (block) onLever(block, undefined);
});

// ---------------------------------------------------------------- Entonnoirs
// Un bloc personnalisé n'a pas d'inventaire côté moteur : les entonnoirs ne le voient pas. On reproduit donc leur
// comportement vanilla : un entonnoir SOUS un coffre y prélève 1 objet par cycle ; un entonnoir dont la sortie vise
// le coffre (au-dessus, orienté vers le bas, ou sur un côté, orienté vers lui) y dépose 1 objet par cycle.
// Un entonnoir alimenté en redstone (toggle_bit) est bloqué, comme en vanilla.
const HOPPER = "minecraft:hopper";
const HOPPER_OUTPUT = { 0: [0, -1, 0], 2: [0, 0, -1], 3: [0, 0, 1], 4: [-1, 0, 0], 5: [1, 0, 0] };
const HOPPER_FEEDERS = [[0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];

function activeHopper(block) {
    return block?.typeId === HOPPER && block.permutation.getState("toggle_bit") !== true;
}

function hopperContainer(block) {
    return block.getComponent("minecraft:inventory")?.container;
}

/** Déplace un seul objet du premier emplacement non vide de `from` vers `to`. */
function moveOne(from, to) {
    for (let i = 0; i < from.size; i++) {
        const item = from.getItem(i);
        if (!item) continue;
        const one = item.clone();
        one.amount = 1;
        if (to.addItem(one)) return false; // destination pleine pour cet objet : on n'essaie pas les suivants (comme vanilla)
        if (item.amount > 1) {
            item.amount -= 1;
            from.setItem(i, item);
        } else {
            from.setItem(i, undefined);
        }
        return true;
    }
    return false;
}

function runHoppers() {
    for (const id of DIMENSIONS) {
        let entities;
        try {
            entities = world.getDimension(id).getEntities(storageQuery());
        } catch {
            continue;
        }
        for (const entity of entities) {
            try {
                const chest = blockOf(entity);
                const container = chest && isChestType(chest.typeId) ? containerOf(entity) : undefined;
                if (!container) continue;
                // Un double coffre se remplit et se vide aussi par les entonnoirs collés à sa moitié esclave.
                const halves = [chest];
                if (halfOf(chest) === "master" && isHalfOf(partnerOf(chest), chest, "slave")) halves.push(partnerOf(chest));
                for (const part of halves) {
                    const at = (dx, dy, dz) => part.dimension.getBlock({ x: part.x + dx, y: part.y + dy, z: part.z + dz });
                    for (const [dx, dy, dz] of HOPPER_FEEDERS) {
                        const feeder = at(dx, dy, dz);
                        if (!activeHopper(feeder)) continue;
                        const [ox, oy, oz] = HOPPER_OUTPUT[feeder.permutation.getState("facing_direction")] ?? [];
                        if (feeder.x + ox !== part.x || feeder.y + oy !== part.y || feeder.z + oz !== part.z) continue;
                        const source = hopperContainer(feeder);
                        if (source) moveOne(source, container);
                    }
                    const below = at(0, -1, 0);
                    if (activeHopper(below)) {
                        const target = hopperContainer(below);
                        if (target) moveOne(container, target);
                    }
                }
            } catch {
                // chunk voisin non chargé : on réessaie au prochain cycle
            }
        }
    }
}

system.runInterval(runHoppers, HOPPER_TICKS);

// Nettoyage : une entité de stockage dont le bloc a disparu (commande, piston, ...) rend son contenu.
system.runInterval(() => {
    for (const id of DIMENSIONS) {
        let entities;
        try {
            entities = world.getDimension(id).getEntities(storageQuery());
        } catch {
            continue;
        }
        for (const entity of entities) {
            const block = blockOf(entity);
            if (block?.typeId === REMOVED_MULTI) {
                removeMultiChest(block);
            } else if (block && !isChestType(block.typeId)) {
                spillContents(entity, entity.location);
                entity.remove();
            }
        }
    }
}, 40);

installMonitor({
    ensureStorage, storageOf, storageTypeFor, containerOf, blockOf, centerOf,
    readEnchantments, enchantmentFamily, monitorStorage,
    sortNear: triggerSortNear,
    splitNear: (block, player) => {
        triggerSplitNear(block, player);
        triggerRelaysNear(block, player);
    },
    // État du câblage pour l'écran Diagnostic : trieur et éclateur dans le rayon du levier.
    diagnostics: (block) => ({
        sorter: Boolean(nearestChest(block.dimension, centerOf(block), SORTER, LEVER_RADIUS)),
        splitter: Boolean(nearestChest(block.dimension, centerOf(block), SPLIT_SOURCE, LEVER_RADIUS)),
    }),
});
