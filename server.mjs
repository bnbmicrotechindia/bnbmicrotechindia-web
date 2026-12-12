import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  let candidate = path.normalize(path.join(__dirname, urlPath));

  // Prevent path traversal outside workspace root
  if (!candidate.startsWith(__dirname)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  // Redirect clean directory URLs without trailing slash (e.g. /about -> /about/)
  // so relative asset links resolve cleanly.
  if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
    if (!urlPath.endsWith("/")) {
      res.writeHead(301, { Location: `${urlPath}/` });
      return res.end();
    }
    candidate = path.join(candidate, "index.html");
  }

  if (!fs.existsSync(candidate) || !fs.statSync(candidate).isFile()) {
    const notFound = path.join(__dirname, "404.html");
    res.writeHead(404, { "Content-Type": MIME[".html"] });
    return fs.createReadStream(notFound).pipe(res);
  }

  const ext = path.extname(candidate).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(candidate).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`BNB Micro Tech website running at http://127.0.0.1:${PORT}/`);
});
