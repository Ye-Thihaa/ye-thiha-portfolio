import type { IncomingMessage, ServerResponse } from "node:http";
import { handleContact, type ContactEnvironment } from "./contact";

export async function contactNode(req: IncomingMessage & { body?: unknown }, res: ServerResponse, env: ContactEnvironment) {
  try {
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) if (value) headers.set(key, Array.isArray(value) ? value.join(",") : value);
    const protocol = req.headers["x-forwarded-proto"] === "https" ? "https" : "http";
    const url = `${protocol}://${req.headers.host || "localhost"}${req.url || "/api/contact"}`;
    let body: string | undefined;
    if (req.method !== "GET" && req.method !== "HEAD") {
      if (req.body !== undefined) body = typeof req.body === "string" ? req.body : JSON.stringify(req.body);
      else {
        const chunks: Buffer[] = []; let size = 0;
        for await (const chunk of req) { const bytes = Buffer.from(chunk); size += bytes.length; if (size > 20000) { res.writeHead(413, { "Content-Type": "application/json" }); res.end(JSON.stringify({ error: "Message is too large." })); return; } chunks.push(bytes); }
        body = Buffer.concat(chunks).toString("utf8");
      }
    }
    const response = await handleContact(new Request(url, { method: req.method, headers, body }), env);
    res.writeHead(response.status, Object.fromEntries(response.headers.entries()));
    res.end(await response.text());
  } catch { res.writeHead(500, { "Content-Type": "application/json" }); res.end(JSON.stringify({ error: "The form is temporarily unavailable. Please email me directly." })); }
}
