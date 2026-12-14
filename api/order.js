// POST /api/order — sends a website order to BOTH owner WhatsApp numbers via CallMeBot.
// Runs as a Vercel serverless function (and locally through server.js).
//
// Setup (once): each owner phone registers with CallMeBot and gets an API key, then add
// these Environment Variables in Vercel (Project → Settings → Environment Variables):
//   CALLMEBOT_KEY_1  = API key for +91 70216 20198
//   CALLMEBOT_KEY_2  = API key for +91 79851 80852
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const OWNERS = [
  { phone: "+917021620198", keyEnv: "CALLMEBOT_KEY_1" },
  { phone: "+917985180852", keyEnv: "CALLMEBOT_KEY_2" }
];

// Load the product catalogue from the site so prices/names can't be faked by the browser.
let catalogue;
function products() {
  if (!catalogue) {
    const src = fs.readFileSync(path.join(__dirname, "..", "public", "js", "products.js"), "utf8");
    const sandbox = { window: {} };
    vm.runInNewContext(src, sandbox);
    catalogue = sandbox.window;
  }
  return catalogue;
}

function clean(v, max) {
  return String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);
}

function buildMessage(body, origin) {
  const cat = products();
  const d = {
    name: clean(body.name, 80),
    boat: clean(body.boat, 80),
    phone: clean(body.phone, 30),
    note: clean(body.note, 400)
  };
  if (!d.name || !d.boat) throw new Error("Name and boat name are required.");

  const items = (Array.isArray(body.items) ? body.items : []).slice(0, 60).map((x) => {
    const p = cat.PRODUCTS.find((q) => q.id === x.id);
    const qty = Math.max(1, Math.min(999, parseInt(x.qty, 10) || 1));
    return p && { p, qty };
  }).filter(Boolean);
  if (!items.length) throw new Error("The cart is empty.");

  const pcs = items.reduce((n, x) => n + x.qty, 0);
  const lines = [
    "*New order — Mspark website*",
    "",
    "*Customer details*",
    "Name: " + d.name,
    "Boat name: " + d.boat
  ];
  if (d.phone) lines.push("Phone: " + d.phone);
  if (d.note) lines.push("Note: " + d.note);
  lines.push("", "*Order (" + items.length + " items, " + pcs + " pcs)*");
  items.forEach((x, i) => {
    lines.push((i + 1) + ". " + x.p.name + " — Qty: " + x.qty);
    lines.push("   Photo: " + origin + cat.productImg(x.p.img[0]));
    lines.push("   Link: " + origin + "/product.html?id=" + x.p.id);
  });
  return lines.join("\n");
}

async function sendTo(owner, text) {
  const key = process.env[owner.keyEnv];
  if (!key) return { phone: owner.phone, ok: false, error: "not configured" };
  const url = "https://api.callmebot.com/whatsapp.php?phone=" + encodeURIComponent(owner.phone) +
    "&text=" + encodeURIComponent(text) + "&apikey=" + encodeURIComponent(key);
  try {
    const r = await fetch(url);
    const body = await r.text();
    const ok = r.ok && !/error|invalid|not allowed/i.test(body);
    return { phone: owner.phone, ok, error: ok ? undefined : "send failed" };
  } catch (e) {
    return { phone: owner.phone, ok: false, error: "network error" };
  }
}

async function readJson(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body);
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

function reply(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(data));
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return reply(res, 405, { ok: false, error: "Use POST" });
  let body, text;
  try {
    body = await readJson(req);
    const host = req.headers["x-forwarded-host"] || req.headers.host || "";
    const proto = req.headers["x-forwarded-proto"] || (/^localhost|^127\./.test(host) ? "http" : "https");
    text = buildMessage(body, proto + "://" + host);
  } catch (e) {
    return reply(res, 400, { ok: false, error: e.message || "Bad request" });
  }
  const results = await Promise.all(OWNERS.map((o) => sendTo(o, text)));
  const sent = results.filter((r) => r.ok).length;
  // ok = both owners got it. The page falls back to opening WhatsApp if not.
  return reply(res, sent === OWNERS.length ? 200 : 502, { ok: sent === OWNERS.length, sent, results, text });
};
