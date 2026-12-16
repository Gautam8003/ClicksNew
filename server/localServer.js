import "dotenv/config";
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import authHandler from "../api/auth.js";
import mediaHandler from "../api/media.js";
import uploadHandler from "../api/upload.js";
import { getLocalUploadsDir } from "./lib/storage.js";
import { sendJson } from "./lib/httpUtils.js";

const PORT = Number(process.env.PORT) || 5000;

const EXT_TO_MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  if (url.pathname === "/api/auth") {
    return authHandler(req, res);
  }
  if (url.pathname === "/api/media") {
    return mediaHandler(req, res);
  }
  if (url.pathname === "/api/upload") {
    return uploadHandler(req, res);
  }

  if (url.pathname.startsWith("/uploads/")) {
    const safeName = path.basename(url.pathname.slice("/uploads/".length));
    const filePath = path.join(getLocalUploadsDir(), safeName);
    try {
      const data = await fs.readFile(filePath);
      const ext = path.extname(safeName).toLowerCase();
      res.statusCode = 200;
      res.setHeader("Content-Type", EXT_TO_MIME[ext] || "application/octet-stream");
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      res.end(data);
      return;
    } catch {
      sendJson(res, 404, { ok: false, error: "Uploaded image not found." });
      return;
    }
  }

  sendJson(res, 404, { ok: false, error: "API route not found." });
});

server.listen(PORT, () => {
  console.log(`ClicksNew media API server listening on http://localhost:${PORT}`);
});
