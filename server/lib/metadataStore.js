import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { initializeApp, cert, getApps, getApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import {
  DEFAULT_SECTION_SLOTS,
  DEFAULT_GALLERY_ITEMS,
} from "../../shared/mediaSchema.js";

const LOCAL_DATA_FILE = path.resolve(process.cwd(), "server", "data", "media.json");
const SECTIONS_COLLECTION = "media_sections";
const GALLERY_COLLECTION = "media_gallery";

function isFirestoreConfigured() {
  return Boolean(
    process.env.FIREBASE_SERVICE_ACCOUNT_JSON ||
      process.env.GOOGLE_APPLICATION_CREDENTIALS
  );
}

export function getMetadataProviderName() {
  if (isFirestoreConfigured()) return "firestore";
  if (process.env.VERCEL) return "unconfigured";
  return "local-json";
}

function getFirestoreDb() {
  if (getApps().length > 0) {
    return getFirestore(getApp());
  }

  const rawJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (rawJson) {
    const parsed = JSON.parse(rawJson);
    const app = initializeApp({ credential: cert(parsed) });
    return getFirestore(app);
  }

  const app = initializeApp();
  return getFirestore(app);
}

async function ensureLocalSeed() {
  try {
    const raw = await fs.readFile(LOCAL_DATA_FILE, "utf8");
    return JSON.parse(raw);
  } catch {
    const initial = {
      sections: DEFAULT_SECTION_SLOTS.map((item) => ({ ...item })),
      gallery: DEFAULT_GALLERY_ITEMS.map((item) => ({ ...item })),
    };
    await fs.mkdir(path.dirname(LOCAL_DATA_FILE), { recursive: true });
    await fs.writeFile(LOCAL_DATA_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
}

async function writeLocalData(data) {
  await fs.mkdir(path.dirname(LOCAL_DATA_FILE), { recursive: true });
  await fs.writeFile(LOCAL_DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}

async function ensureFirestoreSeed(db) {
  const [secSnap, galSnap] = await Promise.all([
    db.collection(SECTIONS_COLLECTION).limit(1).get(),
    db.collection(GALLERY_COLLECTION).limit(1).get(),
  ]);

  if (!secSnap.empty && !galSnap.empty) return;

  const batch = db.batch();
  if (secSnap.empty) {
    for (const slot of DEFAULT_SECTION_SLOTS) {
      batch.set(db.collection(SECTIONS_COLLECTION).doc(slot.id), {
        ...slot,
        updatedAt: new Date().toISOString(),
      });
    }
  }
  if (galSnap.empty) {
    for (const item of DEFAULT_GALLERY_ITEMS) {
      batch.set(db.collection(GALLERY_COLLECTION).doc(item.id), {
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
  }
  await batch.commit();
}

function assertProductionConfig() {
  if (!isFirestoreConfigured() && process.env.VERCEL) {
    const err = new Error(
      "FIREBASE_SERVICE_ACCOUNT_JSON is required for Firestore persistence in production."
    );
    err.statusCode = 503;
    throw err;
  }
}

export async function getAllMedia({ includeDrafts = false } = {}) {
  assertProductionConfig();

  let sections;
  let gallery;

  if (isFirestoreConfigured()) {
    const db = getFirestoreDb();
    await ensureFirestoreSeed(db);
    const [secSnap, galSnap] = await Promise.all([
      db.collection(SECTIONS_COLLECTION).get(),
      db.collection(GALLERY_COLLECTION).get(),
    ]);
    sections = secSnap.docs.map((doc) => doc.data());
    gallery = galSnap.docs.map((doc) => doc.data());
  } else {
    const local = await ensureLocalSeed();
    sections = local.sections;
    gallery = local.gallery;
  }

  sections.sort((a, b) => (a.order || 0) - (b.order || 0));
  gallery.sort((a, b) => (a.order || 0) - (b.order || 0));

  if (!includeDrafts) {
    sections = sections.filter((item) => item.status === "published");
    gallery = gallery.filter((item) => item.status === "published");
  }

  return { sections, gallery };
}

export async function getSectionSlotById(id) {
  const { sections } = await getAllMedia({ includeDrafts: true });
  return sections.find((item) => item.id === id) || null;
}

export async function getGalleryItemById(id) {
  const { gallery } = await getAllMedia({ includeDrafts: true });
  return gallery.find((item) => item.id === id) || null;
}

const ALLOWED_SECTION_FIELDS = [
  "url",
  "storageId",
  "title",
  "description",
  "category",
  "region",
  "state",
  "status",
];

const ALLOWED_GALLERY_FIELDS = [
  "url",
  "storageId",
  "title",
  "description",
  "category",
  "region",
  "state",
  "order",
  "status",
];

function pickFields(source, allowedKeys) {
  const result = {};
  for (const key of allowedKeys) {
    if (source[key] !== undefined) {
      result[key] = source[key];
    }
  }
  return result;
}

export async function updateSectionSlot(id, updates) {
  assertProductionConfig();
  const safeUpdates = pickFields(updates, ALLOWED_SECTION_FIELDS);
  safeUpdates.updatedAt = new Date().toISOString();

  if (isFirestoreConfigured()) {
    const db = getFirestoreDb();
    await ensureFirestoreSeed(db);
    const docRef = db.collection(SECTIONS_COLLECTION).doc(id);
    const snap = await docRef.get();
    if (!snap.exists) {
      const err = new Error(`Section image record "${id}" not found.`);
      err.statusCode = 404;
      throw err;
    }
    await docRef.update(safeUpdates);
    return { ...snap.data(), ...safeUpdates };
  }

  const data = await ensureLocalSeed();
  const idx = data.sections.findIndex((item) => item.id === id);
  if (idx === -1) {
    const err = new Error(`Section image record "${id}" not found.`);
    err.statusCode = 404;
    throw err;
  }
  data.sections[idx] = { ...data.sections[idx], ...safeUpdates };
  await writeLocalData(data);
  return data.sections[idx];
}

export async function addGalleryItems(newItems) {
  assertProductionConfig();
  const now = new Date().toISOString();

  if (isFirestoreConfigured()) {
    const db = getFirestoreDb();
    await ensureFirestoreSeed(db);
    const existingSnap = await db.collection(GALLERY_COLLECTION).get();
    let maxOrder = existingSnap.docs.reduce(
      (max, doc) => Math.max(max, Number(doc.data().order) || 0),
      0
    );

    const batch = db.batch();
    const created = newItems.map((item) => {
      maxOrder += 1;
      const id = `gal-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
      const record = {
        id,
        section: "gallery",
        url: item.url,
        defaultUrl: item.url,
        storageId: item.storageId || null,
        title: item.title || "Untitled Photograph",
        description: item.description || "",
        category: item.category || "wedding",
        region: item.region || "south",
        state: item.state || "Tamil Nadu",
        order: maxOrder,
        status: item.status === "draft" ? "draft" : "published",
        createdAt: now,
        updatedAt: now,
      };
      batch.set(db.collection(GALLERY_COLLECTION).doc(id), record);
      return record;
    });
    await batch.commit();
    return created;
  }

  const data = await ensureLocalSeed();
  let maxOrder = data.gallery.reduce(
    (max, item) => Math.max(max, Number(item.order) || 0),
    0
  );
  const created = newItems.map((item) => {
    maxOrder += 1;
    const id = `gal-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
    const record = {
      id,
      section: "gallery",
      url: item.url,
      defaultUrl: item.url,
      storageId: item.storageId || null,
      title: item.title || "Untitled Photograph",
      description: item.description || "",
      category: item.category || "wedding",
      region: item.region || "south",
      state: item.state || "Tamil Nadu",
      order: maxOrder,
      status: item.status === "draft" ? "draft" : "published",
      createdAt: now,
      updatedAt: now,
    };
    data.gallery.push(record);
    return record;
  });
  await writeLocalData(data);
  return created;
}

export async function updateGalleryItem(id, updates) {
  assertProductionConfig();
  const safeUpdates = pickFields(updates, ALLOWED_GALLERY_FIELDS);
  safeUpdates.updatedAt = new Date().toISOString();

  if (isFirestoreConfigured()) {
    const db = getFirestoreDb();
    await ensureFirestoreSeed(db);
    const docRef = db.collection(GALLERY_COLLECTION).doc(id);
    const snap = await docRef.get();
    if (!snap.exists) {
      const err = new Error(`Gallery image "${id}" not found.`);
      err.statusCode = 404;
      throw err;
    }
    await docRef.update(safeUpdates);
    return { ...snap.data(), ...safeUpdates };
  }

  const data = await ensureLocalSeed();
  const idx = data.gallery.findIndex((item) => item.id === id);
  if (idx === -1) {
    const err = new Error(`Gallery image "${id}" not found.`);
    err.statusCode = 404;
    throw err;
  }
  data.gallery[idx] = { ...data.gallery[idx], ...safeUpdates };
  await writeLocalData(data);
  return data.gallery[idx];
}

export async function reorderGalleryItems(orderedIds) {
  assertProductionConfig();
  if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
    const err = new Error("orderedIds must be a non-empty array.");
    err.statusCode = 400;
    throw err;
  }

  const now = new Date().toISOString();

  if (isFirestoreConfigured()) {
    const db = getFirestoreDb();
    await ensureFirestoreSeed(db);
    const batch = db.batch();
    orderedIds.forEach((id, index) => {
      batch.update(db.collection(GALLERY_COLLECTION).doc(id), {
        order: index + 1,
        updatedAt: now,
      });
    });
    await batch.commit();
    return getAllMedia({ includeDrafts: true });
  }

  const data = await ensureLocalSeed();
  const orderMap = new Map(orderedIds.map((id, idx) => [id, idx + 1]));
  data.gallery = data.gallery.map((item) =>
    orderMap.has(item.id)
      ? { ...item, order: orderMap.get(item.id), updatedAt: now }
      : item
  );
  data.gallery.sort((a, b) => (a.order || 0) - (b.order || 0));
  await writeLocalData(data);
  return { sections: data.sections, gallery: data.gallery };
}

export async function deleteGalleryItem(id) {
  assertProductionConfig();

  if (isFirestoreConfigured()) {
    const db = getFirestoreDb();
    await ensureFirestoreSeed(db);
    const docRef = db.collection(GALLERY_COLLECTION).doc(id);
    const snap = await docRef.get();
    if (!snap.exists) {
      const err = new Error(`Gallery image "${id}" not found.`);
      err.statusCode = 404;
      throw err;
    }
    const deleted = snap.data();
    await docRef.delete();
    return deleted;
  }

  const data = await ensureLocalSeed();
  const idx = data.gallery.findIndex((item) => item.id === id);
  if (idx === -1) {
    const err = new Error(`Gallery image "${id}" not found.`);
    err.statusCode = 404;
    throw err;
  }
  const [deleted] = data.gallery.splice(idx, 1);
  await writeLocalData(data);
  return deleted;
}
