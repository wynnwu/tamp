import { join, extname } from "node:path";
const dir = import.meta.dir;
const types: Record<string, string> = { ".html": "text/html", ".css": "text/css" };
Bun.serve({
  port: 8801,
  async fetch(req) {
    const p = new URL(req.url).pathname === "/" ? "/index.html" : new URL(req.url).pathname;
    const file = Bun.file(join(dir, p));
    if (!(await file.exists())) return new Response("not found", { status: 404 });
    return new Response(file, { headers: { "content-type": types[extname(p)] ?? "application/octet-stream" } });
  },
});
console.log("serving on http://localhost:8801");
