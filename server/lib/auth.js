import crypto from "node:crypto";

/**
 * Extracts and validates the server-side private management access key.
 * Keeps MEDIA_ADMIN_KEY strictly on the server.
 */
export function verifyAdminRequest(req) {
  const expectedKey = process.env.MEDIA_ADMIN_KEY;
  if (!expectedKey) {
    return {
      ok: false,
      status: 503,
      error: "Server MEDIA_ADMIN_KEY is not configured.",
    };
  }

  const headerKey =
    req.headers["x-admin-key"] ||
    (typeof req.headers.authorization === "string" &&
    req.headers.authorization.startsWith("Bearer ")
      ? req.headers.authorization.slice(7).trim()
      : "");

  if (!headerKey || typeof headerKey !== "string") {
    return {
      ok: false,
      status: 401,
      error: "Management access key is required.",
    };
  }

  const expectedBuf = Buffer.from(expectedKey, "utf8");
  const providedBuf = Buffer.from(headerKey, "utf8");

  if (
    expectedBuf.length !== providedBuf.length ||
    !crypto.timingSafeEqual(expectedBuf, providedBuf)
  ) {
    return {
      ok: false,
      status: 401,
      error: "Invalid management access key.",
    };
  }

  return { ok: true };
}
