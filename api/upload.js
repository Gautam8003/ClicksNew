import { verifyAdminRequest } from "../server/lib/auth.js";
import { parseMultipartImages } from "../server/lib/multipart.js";
import { deleteImageAsset, uploadImageAsset } from "../server/lib/storage.js";
import {
  addGalleryItems,
  getGalleryItemById,
  getSectionSlotById,
  updateGalleryItem,
  updateSectionSlot,
} from "../server/lib/metadataStore.js";
import { handleApiError, sendJson } from "../server/lib/httpUtils.js";

export const config = {
  api: {
    bodyParser: false,
  },
};

/**
 * POST /api/upload — handles validated image uploads and safe replacement.
 */
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    sendJson(res, 405, { ok: false, error: "Method not allowed." });
    return;
  }

  try {
    const authResult = verifyAdminRequest(req);
    if (!authResult.ok) {
      sendJson(res, authResult.status, { ok: false, error: authResult.error });
      return;
    }

    const { fields, files } = await parseMultipartImages(req);
    if (!files.length) {
      sendJson(res, 400, { ok: false, error: "Please attach at least one image file." });
      return;
    }

    const targetType = fields.targetType || "gallery-add";
    const targetId = fields.targetId || "";

    if (targetType === "section") {
      if (!targetId) {
        sendJson(res, 400, { ok: false, error: "Missing section slot targetId." });
        return;
      }
      const existing = await getSectionSlotById(targetId);
      if (!existing) {
        sendJson(res, 404, { ok: false, error: `Section slot "${targetId}" not found.` });
        return;
      }

      const uploaded = await uploadImageAsset(files[0]);
      const updated = await updateSectionSlot(targetId, {
        url: uploaded.url,
        storageId: uploaded.storageId,
        ...(fields.title ? { title: fields.title } : {}),
        ...(fields.description !== undefined ? { description: fields.description } : {}),
        ...(fields.status ? { status: fields.status } : {}),
      });

      if (existing.storageId && existing.storageId !== uploaded.storageId) {
        await deleteImageAsset(existing.storageId);
      }

      sendJson(res, 200, { ok: true, item: updated });
      return;
    }

    if (targetType === "gallery-replace") {
      if (!targetId) {
        sendJson(res, 400, { ok: false, error: "Missing gallery image targetId." });
        return;
      }
      const existing = await getGalleryItemById(targetId);
      if (!existing) {
        sendJson(res, 404, { ok: false, error: `Gallery item "${targetId}" not found.` });
        return;
      }

      const uploaded = await uploadImageAsset(files[0]);
      const updated = await updateGalleryItem(targetId, {
        url: uploaded.url,
        storageId: uploaded.storageId,
      });

      if (existing.storageId && existing.storageId !== uploaded.storageId) {
        await deleteImageAsset(existing.storageId);
      }

      sendJson(res, 200, { ok: true, item: updated });
      return;
    }

    // Default: add one or multiple new gallery photographs
    const uploadedResults = [];
    for (const file of files) {
      const uploaded = await uploadImageAsset(file);
      const baseTitle = file.originalName.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      uploadedResults.push({
        url: uploaded.url,
        storageId: uploaded.storageId,
        title:
          files.length === 1 && fields.title
            ? fields.title
            : fields.title
              ? `${fields.title} (${baseTitle})`
              : baseTitle || "Indian Celebration Photograph",
        description: fields.description || "",
        category: fields.category || "wedding",
        region: fields.region || "south",
        state: fields.state || "Tamil Nadu",
        status: fields.status === "draft" ? "draft" : "published",
      });
    }

    const created = await addGalleryItems(uploadedResults);
    sendJson(res, 201, { ok: true, items: created });
  } catch (err) {
    handleApiError(res, err);
  }
}
