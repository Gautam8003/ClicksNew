import { verifyAdminRequest } from "../server/lib/auth.js";
import {
  deleteImageAsset,
  getStorageProviderName,
} from "../server/lib/storage.js";
import {
  deleteGalleryItem,
  getAllMedia,
  getMetadataProviderName,
  getSectionSlotById,
  reorderGalleryItems,
  updateGalleryItem,
  updateSectionSlot,
} from "../server/lib/metadataStore.js";
import {
  handleApiError,
  readJsonBody,
  sendJson,
} from "../server/lib/httpUtils.js";

/**
 * GET /api/media — returns published portfolio images (or all items with valid admin key).
 * PUT /api/media — updates metadata, resets section photo to default, or reorders gallery.
 * DELETE /api/media — deletes a gallery photograph record and its stored image asset.
 */
export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const url = new URL(req.url, "http://localhost");
      const wantsDrafts = url.searchParams.get("includeDrafts") === "true";

      let includeDrafts = false;
      if (wantsDrafts) {
        const authResult = verifyAdminRequest(req);
        if (!authResult.ok) {
          sendJson(res, authResult.status, { ok: false, error: authResult.error });
          return;
        }
        includeDrafts = true;
      }

      const data = await getAllMedia({ includeDrafts });
      sendJson(res, 200, {
        ok: true,
        ...data,
        providers: {
          storage: getStorageProviderName(),
          metadata: getMetadataProviderName(),
        },
      });
      return;
    }

    const authResult = verifyAdminRequest(req);
    if (!authResult.ok) {
      sendJson(res, authResult.status, { ok: false, error: authResult.error });
      return;
    }

    if (req.method === "PUT") {
      const body = await readJsonBody(req);

      if (body.action === "reorder") {
        const result = await reorderGalleryItems(body.orderedIds);
        sendJson(res, 200, { ok: true, ...result });
        return;
      }

      if (body.action === "reset" && body.type === "section") {
        const existing = await getSectionSlotById(body.id);
        if (!existing) {
          sendJson(res, 404, { ok: false, error: "Section slot not found." });
          return;
        }
        const updated = await updateSectionSlot(body.id, {
          url: existing.defaultUrl ?? "",
          storageId: null,
        });
        if (existing.storageId) {
          await deleteImageAsset(existing.storageId);
        }
        sendJson(res, 200, { ok: true, item: updated });
        return;
      }

      if (body.type === "section" && body.id) {
        const updated = await updateSectionSlot(body.id, body.updates || {});
        sendJson(res, 200, { ok: true, item: updated });
        return;
      }

      if (body.type === "gallery" && body.id) {
        const updated = await updateGalleryItem(body.id, body.updates || {});
        sendJson(res, 200, { ok: true, item: updated });
        return;
      }

      sendJson(res, 400, { ok: false, error: "Unsupported PUT payload." });
      return;
    }

    if (req.method === "DELETE") {
      const url = new URL(req.url, "http://localhost");
      const id = url.searchParams.get("id");
      if (!id) {
        sendJson(res, 400, { ok: false, error: "Missing gallery image id." });
        return;
      }

      const deleted = await deleteGalleryItem(id);
      if (deleted.storageId) {
        await deleteImageAsset(deleted.storageId);
      }
      sendJson(res, 200, { ok: true, deleted });
      return;
    }

    res.setHeader("Allow", "GET, PUT, DELETE");
    sendJson(res, 405, { ok: false, error: "Method not allowed." });
  } catch (err) {
    handleApiError(res, err);
  }
}
