import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { v2 as cloudinary } from "cloudinary";

const LOCAL_UPLOADS_DIR = path.resolve(process.cwd(), "server", "uploads");

const MIME_TO_EXT = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
};

export function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

export function getStorageProviderName() {
  if (isCloudinaryConfigured()) return "cloudinary";
  if (process.env.VERCEL) return "unconfigured";
  return "local-disk";
}

function configureCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

/**
 * Uploads an image buffer to Cloudinary (production) or local disk fallback (dev).
 */
export async function uploadImageAsset({ buffer, mimetype, originalName }) {
  if (isCloudinaryConfigured()) {
    configureCloudinary();
    const folder = process.env.CLOUDINARY_FOLDER || "clicksnew";
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: "image",
          use_filename: false,
          unique_filename: true,
        },
        (error, uploaded) => {
          if (error) reject(error);
          else resolve(uploaded);
        }
      );
      stream.end(buffer);
    });

    return {
      url: result.secure_url,
      storageId: result.public_id,
      provider: "cloudinary",
    };
  }

  if (process.env.VERCEL) {
    const err = new Error(
      "Cloudinary environment variables are required for uploads in production."
    );
    err.statusCode = 503;
    throw err;
  }

  await fs.mkdir(LOCAL_UPLOADS_DIR, { recursive: true });
  const ext = MIME_TO_EXT[mimetype] || path.extname(originalName) || ".jpg";
  const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
  const targetPath = path.join(LOCAL_UPLOADS_DIR, filename);
  await fs.writeFile(targetPath, buffer);

  return {
    url: `/uploads/${filename}`,
    storageId: `local:${filename}`,
    provider: "local-disk",
  };
}

/**
 * Safely deletes a previously uploaded image without touching bundled public/photos assets.
 */
export async function deleteImageAsset(storageId) {
  if (!storageId || typeof storageId !== "string") return;

  if (storageId.startsWith("local:")) {
    if (process.env.VERCEL) return;
    const safeName = path.basename(storageId.slice(6));
    if (!safeName) return;
    const targetPath = path.join(LOCAL_UPLOADS_DIR, safeName);
    await fs.unlink(targetPath).catch(() => {});
    return;
  }

  if (isCloudinaryConfigured()) {
    configureCloudinary();
    await cloudinary.uploader
      .destroy(storageId, { resource_type: "image" })
      .catch(() => {});
  }
}

export function getLocalUploadsDir() {
  return LOCAL_UPLOADS_DIR;
}
