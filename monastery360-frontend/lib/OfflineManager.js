import { openDB } from 'idb';

const DB_NAME = 'monastery360-db';
const DB_VERSION = 2; // Bumped for favourites store
const MONASTERIES_STORE = 'monasteries';
const FAVOURITES_STORE = 'favourites';

export const initDB = async () => {
    return openDB(DB_NAME, DB_VERSION, {
        upgrade(db, oldVersion) {
            // Monasteries store (v1)
            if (!db.objectStoreNames.contains(MONASTERIES_STORE)) {
                const store = db.createObjectStore(MONASTERIES_STORE, { keyPath: 'id' });
                store.createIndex('district', 'district');
                store.createIndex('lineage', 'lineage');
            }
            // Favourites store (v2)
            if (!db.objectStoreNames.contains(FAVOURITES_STORE)) {
                const favStore = db.createObjectStore(FAVOURITES_STORE, { keyPath: 'id' });
                favStore.createIndex('type', 'type'); // 'monastery' | 'artifact'
            }
        },
    });
};

// ─── Monasteries ────────────────────────────────────────────────────────────
export const saveMonasteries = async (monasteries) => {
    const db = await initDB();
    const tx = db.transaction(MONASTERIES_STORE, 'readwrite');
    const store = tx.objectStore(MONASTERIES_STORE);
    await Promise.all(monasteries.map(item => store.put(item)));
    await tx.done;
};

export const getMonasteries = async () => {
    const db = await initDB();
    return db.getAll(MONASTERIES_STORE);
};

export const getMonasteriesByDistrict = async (district) => {
    const db = await initDB();
    return db.getAllFromIndex(MONASTERIES_STORE, 'district', district);
};

export const checkOfflineStatus = () => {
    return typeof navigator !== 'undefined' && !navigator.onLine;
};

// ─── Favourites ──────────────────────────────────────────────────────────────
/**
 * Add an item to favourites
 * @param {object} item - monastery or artifact object, must have .id
 * @param {'monastery'|'artifact'} type
 */
export const addFavourite = async (item, type = 'monastery') => {
    const db = await initDB();
    await db.put(FAVOURITES_STORE, { ...item, type, savedAt: new Date().toISOString() });
};

export const removeFavourite = async (id) => {
    const db = await initDB();
    await db.delete(FAVOURITES_STORE, id);
};

export const getFavourites = async () => {
    const db = await initDB();
    return db.getAll(FAVOURITES_STORE);
};

export const isFavourite = async (id) => {
    const db = await initDB();
    const item = await db.get(FAVOURITES_STORE, id);
    return !!item;
};
