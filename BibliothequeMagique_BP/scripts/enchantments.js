import { tr } from "./i18n.js";

// Identifiants connus ; les noms affichés sont dans les fichiers de langue du RP (ktl73_bib_mag.ench.<identifiant>).
export const KNOWN_ENCHANTMENTS = new Set([
    "sharpness",
    "smite",
    "bane_of_arthropods",
    "fire_aspect",
    "looting",
    "knockback",
    "density",
    "breach",
    "wind_burst",
    "lunge",
    "sweeping",
    "sweeping_edge",
    "mending",
    "unbreaking",
    "efficiency",
    "silk_touch",
    "fortune",
    "luck_of_the_sea",
    "lure",
    "power",
    "punch",
    "flame",
    "infinity",
    "multishot",
    "piercing",
    "quick_charge",
    "impaling",
    "riptide",
    "loyalty",
    "channeling",
    "protection",
    "blast_protection",
    "fire_protection",
    "projectile_protection",
    "thorns",
    "respiration",
    "aqua_affinity",
    "depth_strider",
    "frost_walker",
    "feather_falling",
    "soul_speed",
    "swift_sneak",
    "binding",
    "binding_curse",
    "vanishing",
    "vanishing_curse",
]);

const SPECIALIZED = {
    A: ["protection", "fire_protection", "blast_protection", "projectile_protection", "feather_falling",
        "thorns", "respiration", "aqua_affinity", "depth_strider"],
    W: ["sharpness", "smite", "bane_of_arthropods", "knockback", "fire_aspect", "looting",
        "sweeping", "sweeping_edge", "density", "breach", "lunge"],
    R: ["power", "punch", "flame", "multishot", "piercing", "quick_charge",
        "impaling", "riptide", "loyalty", "channeling"],
};
const FAMILIES = new Map(Object.entries(SPECIALIZED)
    .flatMap(([family, ids]) => ids.map((id) => [id, family])));

export function enchantmentFamily(id) {
    // Universels, multi-usages, trésors et identifiants inconnus relèvent de Misc.
    return FAMILIES.get(id.replace(/^minecraft:/, "")) ?? "M";
}

export function bookFamily(enchantments) {
    const families = new Set(enchantments.map(({ id }) => enchantmentFamily(id)));
    return families.size === 1 ? [...families][0] : "M";
}

/** Nom traduit d'un enchantement ; un identifiant inconnu reste affiché tel quel. */
export function enchantmentName(id) {
    const short = id.replace(/^minecraft:/, "");
    return KNOWN_ENCHANTMENTS.has(short) ? tr(`ench.${short}`) : { text: short };
}
