const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const FILES_DIR = process.env.FILES_DIR || "/data/files";
const META_DIR = process.env.META_DIR || "/data/meta";
const META_FILE = path.join(META_DIR, "archive-meta.json");

fs.mkdirSync(FILES_DIR, { recursive: true });
fs.mkdirSync(META_DIR, { recursive: true });

if (!fs.existsSync(META_FILE)) {
  fs.writeFileSync(
    META_FILE,
    JSON.stringify({ service: "project-archive-backend", updatedAt: new Date().toISOString() }, null, 2),
    "utf8"
  );
}

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    const filesCount = fs.readdirSync(FILES_DIR).length;
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        status: "ok",
        filesDir: FILES_DIR,
        metaDir: META_DIR,
        filesCount,
      })
    );
    return;
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "PROJECT ARCHIVE backend running" }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend listening on 0.0.0.0:${PORT}`);
});