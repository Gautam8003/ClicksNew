import Busboy from "busboy";

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB per photograph
const MAX_FILES = 10;
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

function hasValidImageSignature(buffer, mimetype) {
  if (!buffer || buffer.length < 12) return false;

  if (mimetype === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimetype === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimetype === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  if (mimetype === "image/avif") {
    return buffer.subarray(4, 8).toString("ascii") === "ftyp";
  }

  return false;
}

/**
 * Parses multipart/form-data requests with strict format and size validation.
 */
export function parseMultipartImages(req) {
  return new Promise((resolve, reject) => {
    const contentType = req.headers["content-type"] || "";
    if (!contentType.includes("multipart/form-data")) {
      const err = new Error("Expected multipart/form-data upload.");
      err.statusCode = 400;
      reject(err);
      return;
    }

    const fields = {};
    const files = [];
    let settled = false;

    const fail = (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    };

    const busboy = Busboy({
      headers: req.headers,
      limits: {
        fileSize: MAX_FILE_SIZE_BYTES,
        files: MAX_FILES,
      },
    });

    busboy.on("field", (name, val) => {
      fields[name] = val;
    });

    busboy.on("file", (_fieldname, fileStream, info) => {
      const { filename, mimeType } = info;

      if (!ALLOWED_MIME_TYPES.has(mimeType)) {
        fileStream.resume();
        const err = new Error(
          `Unsupported image format "${mimeType}". Allowed: JPG, PNG, WebP, AVIF.`
        );
        err.statusCode = 400;
        fail(err);
        return;
      }

      const chunks = [];
      let truncated = false;

      fileStream.on("data", (chunk) => {
        chunks.push(chunk);
      });

      fileStream.on("limit", () => {
        truncated = true;
        const err = new Error("File exceeds the 10 MB maximum size limit.");
        err.statusCode = 413;
        fail(err);
      });

      fileStream.on("end", () => {
        if (truncated || settled) return;
        const buffer = Buffer.concat(chunks);
        if (!hasValidImageSignature(buffer, mimeType)) {
          const err = new Error(
            `File "${filename}" contents do not match a valid ${mimeType} image.`
          );
          err.statusCode = 400;
          fail(err);
          return;
        }
        files.push({
          buffer,
          mimetype: mimeType,
          originalName: filename || "upload.jpg",
          size: buffer.length,
        });
      });
    });

    busboy.on("filesLimit", () => {
      const err = new Error(`Maximum ${MAX_FILES} files allowed per upload.`);
      err.statusCode = 400;
      fail(err);
    });

    busboy.on("error", (err) => {
      err.statusCode = err.statusCode || 400;
      fail(err);
    });

    busboy.on("finish", () => {
      if (settled) return;
      settled = true;
      resolve({ fields, files });
    });

    req.pipe(busboy);
  });
}
