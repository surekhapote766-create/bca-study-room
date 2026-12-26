const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const types = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".pdf":"application/pdf",".pptx":"application/vnd.openxmlformats-officedocument.presentationml.presentation"};
const allowed = /^(?:index\.html|styles\.css|app\.js|cs50p(?:-worker)?\.js|cs50p\.css|settings\.js|settings\.css|deep\.css)$|^(?:content|assets|library)\//;
http.createServer((req,res) => {
  let name;
  try { name = decodeURIComponent(new URL(req.url, "http://localhost").pathname).replace(/^\/+/, "") || "index.html"; }
  catch (_) { res.writeHead(400).end(); return; }
  const file = path.resolve(root, name);
  if (!allowed.test(name) || !file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404).end("Not found"); return; }
    res.writeHead(200, {"Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream", "X-Content-Type-Options":"nosniff"});
    if (req.method === "HEAD") { res.end(); return; }
    fs.createReadStream(file).pipe(res);
  });
}).listen(Number(process.env.PORT) || 8000, "127.0.0.1", () => {
  console.log("BCA Study Room is running at http://127.0.0.1:" + (Number(process.env.PORT) || 8000) + "/");
});
