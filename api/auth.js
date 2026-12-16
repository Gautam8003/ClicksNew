import { verifyAdminRequest } from "../server/lib/auth.js";
import { getStorageProviderName } from "../server/lib/storage.js";
import { getMetadataProviderName } from "../server/lib/metadataStore.js";
import { sendJson } from "../server/lib/httpUtils.js";

/**
 * Verifies the server-side private management access key.
 */
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    sendJson(res, 405, { ok: false, error: "Method not allowed." });
    return;
  }

  const authResult = verifyAdminRequest(req);
  if (!authResult.ok) {
    sendJson(res, authResult.status, { ok: false, error: authResult.error });
    return;
  }

  sendJson(res, 200, {
    ok: true,
    authenticated: true,
    providers: {
      storage: getStorageProviderName(),
      metadata: getMetadataProviderName(),
    },
  });
}
