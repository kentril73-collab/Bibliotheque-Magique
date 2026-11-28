const LANG_PREFIX = "ktl73_bib_mag.";

const asPart = (value) => (typeof value === "object" ? value : { text: String(value) });

/** Message traduit côté client (fichiers .lang du RP) : %1, %2... sont remplacés par `args` (textes ou messages). */
export function tr(key, ...args) {
    const message = { translate: LANG_PREFIX + key };
    if (args.length) {
        message.with = args.every((arg) => typeof arg !== "object") ? args.map(String) : { rawtext: args.map(asPart) };
    }
    return message;
}

/** Assemble des textes et des messages en un seul message ; "\n" insère un saut de ligne. */
export const join = (...parts) => ({ rawtext: parts.map(asPart) });

/** Erreur dont le message, traduit dans la langue du joueur, lui est affiché. */
export class UserError extends Error {
    constructor(key, ...args) {
        super(key);
        this.name = "UserError";
        this.raw = tr(key, ...args);
    }
}
