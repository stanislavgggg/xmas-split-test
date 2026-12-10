// Minimal static server, no deps. Serves index.html for /, /lt, /lv, /es and any other path.
const http = require("http");
const fs = require("fs");
const path = require("path");
const PORT = process.env.PORT || 3000;
const html = fs.readFileSync(path.join(__dirname, "index.html"));
http.createServer((req, res) => {
  const url = (req.url || "/").split("?")[0];
  if (url === "/health") { res.writeHead(200, { "Content-Type": "text/plain" }); return res.end("ok"); }
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-cache",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer-when-downgrade"
  });
  res.end(req.method === "HEAD" ? undefined : html);
}).listen(PORT, "0.0.0.0", () => console.log("wheel-landing listening on " + PORT));

// Graceful shutdown on redeploy (Railway sends SIGTERM).
for (const sig of ["SIGTERM", "SIGINT"]) process.on(sig, () => process.exit(0));
