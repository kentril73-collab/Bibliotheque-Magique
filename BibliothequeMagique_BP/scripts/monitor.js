import { world, system } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";
import { bookFamily, enchantmentName } from "./enchantments.js";
import { tr, join, UserError } from "./i18n.js";

const NS = "ktl73_bib_mag";
const MONITOR = `${NS}:moniteur_enchantements`;
const SUPER_MONITOR = `${NS}:super_moniteur`;
const isMonitor = (block) => block?.typeId === MONITOR || block?.typeId === SUPER_MONITOR;
const CORE = `${NS}:moniteur_core`;
const SCREEN = `${NS}:moniteur_ecran`;
const RECEIVER = `${NS}:coffre_receveur`;
const RECEIVER_STORAGE = `${NS}:receveur_storage`;
const SUPER_TITLE = tr("ui.super.title");
const RECEIVER_TITLE = tr("ui.monitor.title");
const SEARCH_TITLE = tr("ui.search.title");
const CATEGORIES = [
    { id: "weapons", family: "W", icon: "⚔️" }, { id: "armor", family: "A", icon: "🛡" },
    { id: "tools", family: "T", icon: "⛏" }, { id: "ranged", family: "R", icon: "🏹" },
    { id: "misc", family: "M", icon: "✨" },
];
const categoryName = ({ id }) => tr(`category.${id}`);
const categoryLabel = (category) => join(`${category.icon} `, categoryName(category));
const PAGE_SIZE = 12;

export function installMonitor(helpers) {
    const { ensureStorage, storageOf, storageTypeFor, containerOf, blockOf, centerOf,
        readEnchantments, enchantmentFamily, monitorStorage, sortNear, splitNear, diagnostics } = helpers;
    const busy = new Set();

    function requireContainer(entity) {
        const container = containerOf(entity);
        if (!container) throw new Error(`Inventory missing: ${entity.typeId} (${entity.id}).`);
        return container;
    }

    function coreOf(block) {
        if (!block?.isValid || !isMonitor(block)) throw new UserError("err.monitor_gone");
        const cores = block.dimension.getEntities({ type: CORE, location: centerOf(block), maxDistance: 1 })
            .filter((entity) => {
                const at = blockOf(entity);
                return at?.x === block.x && at.y === block.y && at.z === block.z;
            });
        const core = cores[0] ?? block.dimension.spawnEntity(CORE, {
            x: block.x + 0.5, y: block.y, z: block.z + 0.5,
        });
        for (const duplicate of cores.slice(1)) duplicate.remove();
        return core;
    }

    // L'écran d'un bloc : la boîte de sélection d'un bloc Bedrock s'arrête à 16 px de haut ; cette entité,
    // posée à +1 bloc, porte la zone de clic de la tablette et des écrans situés au-dessus (menu au clic).
    function screenZoneEvent(block) {
        return block.typeId === SUPER_MONITOR ? `${NS}:zone_super` : `${NS}:zone_monitor`;
    }

    function blockUnder(entity) {
        try {
            const { x, y, z } = entity.location;
            return entity.dimension.getBlock({ x: Math.floor(x), y: Math.floor(y) - 1, z: Math.floor(z) });
        } catch (error) {
            if (error.name !== "LocationInUnloadedChunkError" && error.name !== "LocationOutOfWorldBoundariesError") throw error;
            return undefined;
        }
    }

    function screensAbove(block) {
        return block.dimension.getEntities({
            type: SCREEN, location: { x: block.x + 0.5, y: block.y + 1, z: block.z + 0.5 }, maxDistance: 1,
        }).filter((entity) => {
            const { x, y, z } = entity.location;
            return Math.floor(x) === block.x && Math.floor(y) === block.y + 1 && Math.floor(z) === block.z;
        });
    }

    function screenOf(block) {
        if (!block?.isValid || !isMonitor(block)) throw new UserError("err.monitor_gone");
        const screens = screensAbove(block);
        let screen = screens[0];
        if (!screen) {
            screen = block.dimension.spawnEntity(SCREEN, { x: block.x + 0.5, y: block.y + 1, z: block.z + 0.5 });
            screen.triggerEvent(screenZoneEvent(block));
        }
        for (const duplicate of screens.slice(1)) duplicate.remove();
        return screen;
    }

    function validateSession(player, block, core) {
        if (!player.isValid || player.dimension.id !== block.dimension.id
            || Math.hypot(player.location.x - block.x - 0.5, player.location.y - block.y,
                player.location.z - block.z - 0.5) > 8) {
            throw new UserError("err.too_far");
        }
        if (!block.isValid || (core ? !isMonitor(block) || !core.isValid : block.typeId !== RECEIVER)) {
            throw new UserError("err.block_changed");
        }
    }

    function matches(item, category, level) {
        return item?.typeId === "minecraft:enchanted_book"
            && bookFamily(readEnchantments(item)) === CATEGORIES[category].family
            && readEnchantments(item).some((enchantment) =>
                enchantment.level === level);
    }

    function validateFilter(category, level) {
        if (!Number.isInteger(category) || category < 0 || category >= CATEGORIES.length
            || !Number.isInteger(level) || level < 1 || level > 5) {
            throw new UserError("err.invalid_filter");
        }
    }

    function scanChests(block, category, level) {
        validateFilter(category, level);
        if (!block?.isValid || !isMonitor(block)) throw new UserError("err.monitor_missing");
        const matchesFound = [];
        const seen = new Set();
        for (const entity of block.dimension.getEntities({ families: [`${NS}_chest`] })) {
            if (!entity.isValid) continue;
            const chest = monitorStorage(blockOf(entity));
            if (!chest) continue;
            const key = `${chest.x}|${chest.y}|${chest.z}`;
            if (seen.has(key)) continue;
            seen.add(key);
            ensureStorage(chest);
            const storage = storageOf(chest).find((entry) => entry.typeId === storageTypeFor(chest));
            if (!storage) throw new UserError("err.source_storage");
            const container = requireContainer(storage);
            for (let slot = 0; slot < container.size; slot++) {
                const item = container.getItem(slot);
                if (matches(item, category, level)) matchesFound.push({ entity: storage, slot, item });
            }
        }
        return matchesFound;
    }

    function neighborBlock(block, dx, dy, dz) {
        try {
            return block.dimension.getBlock({ x: block.x + dx, y: block.y + dy, z: block.z + dz });
        } catch (error) {
            if (error.name !== "LocationInUnloadedChunkError" && error.name !== "LocationOutOfWorldBoundariesError") throw error;
            console.warn(`[${NS}] monitor neighbor unreachable: ${error}`);
            return undefined;
        }
    }

    function receiverOf(block) {
        if (!block?.isValid || !isMonitor(block)) throw new UserError("err.monitor_missing");
        const found = [];
        for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
                for (let dz = -1; dz <= 1; dz++) {
                    if (!dx && !dy && !dz) continue;
                    const neighbor = neighborBlock(block, dx, dy, dz);
                    if (neighbor?.typeId !== RECEIVER) continue;
                    ensureStorage(neighbor);
                    const entity = storageOf(neighbor).find((entry) => entry.typeId === RECEIVER_STORAGE);
                    if (!entity) throw new UserError("err.receiver_storage");
                    found.push({ entity, distance: dx * dx + dy * dy + dz * dz });
                }
            }
        }
        found.sort((a, b) => a.distance - b.distance || a.entity.id.localeCompare(b.entity.id));
        return found[0]?.entity;
    }

    function transferSelectedStack(block, category, level, selection) {
        validateFilter(category, level);
        if (!selection || typeof selection.id !== "string" || selection.level !== level
            || (CATEGORIES[category].family !== "M"
                && enchantmentFamily(selection.id) !== CATEGORIES[category].family)) {
            throw new UserError("err.invalid_selection");
        }
        const receiver = receiverOf(block);
        if (!receiver) throw new UserError("err.no_receiver");
        const target = requireContainer(receiver);
        const found = scanChests(block, category, level);
        const entry = found.find(({ entity, item }) => entity.id !== receiver.id && readEnchantments(item)
            .some(({ id, level: itemLevel }) => id === selection.id && itemLevel === selection.level));
        if (!entry) return { moved: 0, remaining: 0 };
        // Un seul emplacement source, sans await entre le nouveau scan et le transfert.
        const source = requireContainer(entry.entity);
        const item = source.getItem(entry.slot);
        const rest = source.transferItem(entry.slot, target);
        return { moved: item.amount - (rest?.amount ?? 0), remaining: rest?.amount ?? 0 };
    }

    function enchantmentChoices(found, category, level) {
        validateFilter(category, level);
        const counts = new Map();
        for (const { item } of found) {
            if (!matches(item, category, level)) continue;
            for (const enchantment of readEnchantments(item)) {
                if (enchantment.level !== level) continue;
                const previous = counts.get(enchantment.id);
                counts.set(enchantment.id, {
                    id: enchantment.id, level, count: (previous?.count ?? 0) + item.amount,
                });
            }
        }
        return [...counts.values()].sort((a, b) => a.id.localeCompare(b.id));
    }

    // Compteurs dynamiques : livres, enchantements et catégories réellement stockés dans les coffres chargés.
    function libraryStats(block) {
        if (!block?.isValid || !isMonitor(block)) throw new UserError("err.monitor_missing");
        const seen = new Set();
        const enchantments = new Set();
        const perFamily = new Map();
        let books = 0;
        let chests = 0;
        for (const entity of block.dimension.getEntities({ families: [`${NS}_chest`] })) {
            if (!entity.isValid) continue;
            const chest = monitorStorage(blockOf(entity));
            if (!chest) continue;
            const key = `${chest.x}|${chest.y}|${chest.z}`;
            if (seen.has(key)) continue;
            seen.add(key);
            chests++;
            ensureStorage(chest);
            const storage = storageOf(chest).find((entry) => entry.typeId === storageTypeFor(chest));
            const container = storage ? containerOf(storage) : undefined;
            if (!container) continue;
            for (let slot = 0; slot < container.size; slot++) {
                const item = container.getItem(slot);
                if (item?.typeId !== "minecraft:enchanted_book") continue;
                const list = readEnchantments(item);
                books += item.amount;
                perFamily.set(bookFamily(list), (perFamily.get(bookFamily(list)) ?? 0) + item.amount);
                for (const { id } of list) enchantments.add(id);
            }
        }
        return { books, enchantments: enchantments.size, categories: perFamily.size, perFamily, chests };
    }

    function safeStats(block) {
        try {
            return libraryStats(block);
        } catch (error) {
            console.warn(`[${NS}] stocks unavailable: ${error}`);
            return undefined;
        }
    }

    function statsLines(stats) {
        return join(tr("ui.stats.books", stats.books), "\n", tr("ui.stats.enchantments", stats.enchantments), "\n",
            tr("ui.stats.categories", stats.categories));
    }

    async function showForm(form, player) {
        const response = await form.show(player);
        if (response.canceled && response.cancelationReason === "UserBusy") {
            player.sendMessage(tr("msg.busy"));
        }
        return response;
    }

    // Station centrale : accueil du Super Moniteur, actions mises en avant, détails techniques en Diagnostic.
    async function openSuperMonitor(player, block) {
        while (true) {
            validateSession(player, block, coreOf(block));
            const stats = safeStats(block);
            const result = await showForm(new ActionFormData().title(SUPER_TITLE)
                .body(join(tr("ui.super.heading"), "\n", tr("ui.super.intro"), "\n\n",
                    stats ? join(statsLines(stats), "\n\n") : "", tr("ui.super.choose")))
                .button(tr("ui.super.sort"))
                .button(tr("ui.super.split"))
                .button(tr("ui.super.search"))
                .button(tr("ui.super.stocks"))
                .button(tr("ui.super.diagnostic"))
                .button(tr("ui.close")), player);
            if (result.canceled || result.selection === 5) return;
            validateSession(player, block, coreOf(block));
            if (result.selection === 0 || result.selection === 1) {
                if (result.selection === 0) sortNear(block, player);
                else splitNear(block, player);
                block.dimension.playSound("random.click", centerOf(block));
                return;
            }
            if (result.selection === 2) await runSearch(player, block, coreOf(block));
            else if (result.selection === 3) await showStocks(player, block, coreOf(block));
            else if (result.selection === 4) await showDiagnostic(player, block, coreOf(block));
            else throw new UserError("err.invalid_action");
        }
    }

    // Moniteur Receveur : consultation de la bibliothèque (recherche, stocks, récupération).
    async function openMonitor(player, block) {
        const core = coreOf(block);
        while (true) {
            validateSession(player, block, core);
            const stats = safeStats(block);
            const result = await showForm(new ActionFormData().title(RECEIVER_TITLE)
                .body(join(tr("ui.monitor.intro"), "\n\n", stats ? join(statsLines(stats), "\n\n") : "",
                    tr("ui.monitor.ask")))
                .button(tr("ui.monitor.search"))
                .button(tr("ui.super.stocks"))
                .button(tr("ui.monitor.retrieve"))
                .button(tr("ui.back")), player);
            if (result.canceled || result.selection === 3) return;
            validateSession(player, block, core);
            if (result.selection === 0) await runSearch(player, block, core);
            else if (result.selection === 1) await showStocks(player, block, core);
            else if (result.selection === 2) await retrieveAvailable(player, block, core);
            else throw new UserError("err.invalid_action");
        }
    }

    async function runSearch(player, block, core) {
        validateSession(player, block, core);
        while (true) {
            const filter = await selectFilter(player, block, core);
            if (!filter) return;
            if (!await showEnchantments(player, block, core, filter.category, filter.level)) return;
        }
    }

    // Reprend la dernière recherche mémorisée sur le cœur ; sinon, propose directement une nouvelle recherche.
    async function retrieveAvailable(player, block, core) {
        const category = core.getDynamicProperty(`${NS}:category`);
        const level = core.getDynamicProperty(`${NS}:level`);
        const saved = Number.isInteger(category) && category >= 0 && category < CATEGORIES.length
            && Number.isInteger(level) && level >= 1 && level <= 5;
        if (!saved) return runSearch(player, block, core);
        if (await showEnchantments(player, block, core, category, level)) await runSearch(player, block, core);
    }

    async function showStocks(player, block, core) {
        validateSession(player, block, core);
        const stats = libraryStats(block);
        const lines = CATEGORIES.map((category) =>
            tr("ui.stocks.line", `${category.icon} `, categoryName(category), stats.perFamily.get(category.family) ?? 0));
        await showForm(new ActionFormData().title(tr("ui.stocks.title"))
            .body(join(statsLines(stats), "\n\n", tr("ui.stocks.by_category"), "\n",
                ...lines.flatMap((line, index) => (index ? ["\n", line] : [line]))))
            .button(tr("ui.back")), player);
    }

    // Écran technique : regroupe les informations de câblage autrefois affichées sur l’écran principal.
    async function showDiagnostic(player, block, core) {
        validateSession(player, block, core);
        const stats = safeStats(block);
        let receiver;
        try {
            receiver = receiverOf(block);
        } catch {
            receiver = undefined;
        }
        const state = diagnostics ? diagnostics(block) : {};
        const mark = (ok) => (ok ? "§a✔§r" : "§c✘§r");
        await showForm(new ActionFormData().title(tr("ui.super.diagnostic"))
            .body(join(tr("ui.diag.intro"), "\n\n",
                mark(state.sorter), " ", tr("ui.diag.sorter"), "\n",
                mark(state.splitter), " ", tr("ui.diag.splitter"), "\n",
                mark(Boolean(receiver)), " ", tr("ui.diag.receiver"), "\n",
                tr("ui.diag.indexed", stats ? stats.chests : "?"), "\n\n",
                stats ? statsLines(stats) : tr("ui.diag.unavailable")))
            .button(tr("ui.back")), player);
    }

    async function selectFilter(player, block, core) {
        const savedCategory = core.getDynamicProperty(`${NS}:category`);
        const savedLevel = core.getDynamicProperty(`${NS}:level`);
        const filter = new ModalFormData().title(SEARCH_TITLE)
            .dropdown(tr("ui.search.category"), CATEGORIES.map(categoryLabel), {
                defaultValueIndex: Number.isInteger(savedCategory) && savedCategory >= 0 && savedCategory < 5 ? savedCategory : 0,
            })
            .dropdown(tr("ui.search.level"), ["1", "2", "3", "4", "5"], {
                defaultValueIndex: Number.isInteger(savedLevel) && savedLevel >= 1 && savedLevel <= 5 ? savedLevel - 1 : 0,
            })
            .submitButton(tr("ui.search.submit"));
        const response = await showForm(filter, player);
        if (response.canceled) return undefined;
        validateSession(player, block, core);
        const [category, levelIndex] = response.formValues ?? [];
        const level = typeof levelIndex === "number" ? levelIndex + 1 : 0;
        validateFilter(category, level);
        core.setDynamicProperty(`${NS}:category`, category);
        core.setDynamicProperty(`${NS}:level`, level);
        return { category, level };
    }

    async function showEnchantments(player, block, core, category, level) {
        let page = 0;
        while (true) {
            validateSession(player, block, core);
            const found = scanChests(block, category, level);
            const choices = enchantmentChoices(found, category, level);
            const pages = Math.max(1, Math.ceil(choices.length / PAGE_SIZE));
            page = Math.min(page, pages - 1);
            const visible = choices.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
            const count = found.reduce((sum, { item }) => sum + item.amount, 0);
            const form = new ActionFormData().title(SEARCH_TITLE)
                .body(join(tr("ui.results.heading", categoryLabel(CATEGORIES[category]), level), "\n",
                    tr("ui.results.count", count), "\n\n",
                    choices.length ? join(tr("ui.results.choose"), "\n", tr("ui.results.send"))
                        : tr("ui.results.none"),
                    "\n\n", tr("ui.results.page", page + 1, pages)));
            for (const { id, level: enchantmentLevel, count: amount } of visible) {
                form.button(join(enchantmentName(id), ` ${enchantmentLevel} × ${amount}`));
            }
            form.button(tr("ui.results.new"))
                .button(tr("ui.results.prev"))
                .button(tr("ui.results.next"))
                .button(tr("ui.back"));
            const result = await showForm(form, player);
            if (result.canceled || result.selection === visible.length + 3) return false;
            validateSession(player, block, core);
            const index = result.selection;
            if (!Number.isInteger(index) || index < 0 || index > visible.length + 3) {
                throw new UserError("err.invalid_selection");
            }
            if (index < visible.length) {
                const selected = visible[index];
                const confirmation = await showForm(new ActionFormData().title(tr("ui.confirm.title"))
                    .body(join("§l", enchantmentName(selected.id), ` ${selected.level} × ${selected.count}§r\n\n`,
                        tr("ui.confirm.ask"), "\n", tr("ui.confirm.intact")))
                    .button(tr("ui.confirm.transfer")).button(tr("ui.back")), player);
                if (confirmation.canceled || confirmation.selection === 1) continue;
                validateSession(player, block, core);
                if (confirmation.selection !== 0) throw new UserError("err.invalid_action");
                const { moved, remaining } = transferSelectedStack(block, category, level, selected);
                player.sendMessage(moved > 0 ? tr("msg.transferred")
                    : remaining ? tr("msg.receiver_full") : tr("msg.unavailable"));
            } else if (index === visible.length) return true;
            else if (index === visible.length + 1) page = Math.max(0, page - 1);
            else if (index === visible.length + 2) page = Math.min(pages - 1, page + 1);
        }
    }

    function report(error, player) {
        console.warn(`[${NS}] monitor/receiver: ${error?.stack ?? error}`);
        if (player?.isValid) player.sendMessage(tr("msg.failed", error.raw ?? String(error.message ?? error)));
    }

    function interact(block, player, open) {
        if (!player || player.isSneaking || busy.has(player.id)) return;
        busy.add(player.id);
        system.run(() => {
            open(player, block).catch((error) => report(error, player)).finally(() => busy.delete(player.id));
        });
    }

    system.beforeEvents.startup.subscribe(({ blockComponentRegistry }) => {
        blockComponentRegistry.registerCustomComponent(`${NS}:monitor`, {
            onPlace({ block }) {
                coreOf(block);
                screenOf(block);
            },
            onTick({ block }) {
                // Un tick déjà planifié peut arriver après le retrait du bloc.
                if (block.isValid && isMonitor(block)) {
                    coreOf(block);
                    screenOf(block);
                }
            },
            onPlayerInteract: ({ block, player }) =>
                interact(block, player, block.typeId === SUPER_MONITOR ? openSuperMonitor : openMonitor),
            onPlayerBreak({ block }) {
                for (const entity of block.dimension.getEntities({ type: CORE, location: centerOf(block), maxDistance: 1 })) {
                    const at = blockOf(entity);
                    if (at?.x === block.x && at.y === block.y && at.z === block.z) entity.remove();
                }
                for (const entity of screensAbove(block)) entity.remove();
            },
        });
    });

    // Clic sur la tablette ou les écrans (entité moniteur_ecran) : même action qu'un clic sur le bloc.
    world.beforeEvents.playerInteractWithEntity.subscribe(({ target, player }) => {
        if (target.typeId !== SCREEN) return;
        const block = blockUnder(target);
        if (block && isMonitor(block)) {
            interact(block, player, block.typeId === SUPER_MONITOR ? openSuperMonitor : openMonitor);
        }
    });

    // Joueur accroupi : l'écran devient non ciblable, pour poser un bloc contre le moniteur (comme les coffres).
    const flattenedScreens = new Map();
    system.runInterval(() => {
        const wanted = new Map();
        for (const player of world.getAllPlayers()) {
            if (!player.isSneaking) continue;
            for (const entity of player.dimension.getEntities({ type: SCREEN, location: player.location, maxDistance: 8 })) {
                wanted.set(entity.id, entity);
            }
        }
        for (const [id, entity] of wanted) {
            if (flattenedScreens.has(id)) continue;
            flattenedScreens.set(id, entity);
            entity.triggerEvent(`${NS}:untargetable`);
        }
        for (const [id, entity] of flattenedScreens) {
            if (wanted.has(id)) continue;
            flattenedScreens.delete(id);
            if (!entity.isValid) continue;
            const block = blockUnder(entity);
            if (block && isMonitor(block)) entity.triggerEvent(screenZoneEvent(block));
        }
    }, 2);

    system.runInterval(() => {
        for (const id of ["overworld", "nether", "the_end"]) {
            for (const entity of world.getDimension(id).getEntities({ type: CORE })) {
                const block = blockOf(entity);
                if (block && !isMonitor(block)) entity.remove();
            }
            for (const entity of world.getDimension(id).getEntities({ type: SCREEN })) {
                const block = blockUnder(entity);
                if (block && !isMonitor(block)) entity.remove();
            }
        }
    }, 40);

    return { scanChests, receiverOf, transferSelectedStack, enchantmentChoices, matches, libraryStats,
        openMonitor, openSuperMonitor, coreOf, screenOf, validateSession };
}
