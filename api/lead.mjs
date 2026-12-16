import crypto from "node:crypto";

const SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const DEFAULT_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbxRYo4_pTp5i2X5uc_HxC0-FjqLNHAuR8CzDWPlXci_e7ccR3bq48NIscZNXQPRIuBZ/exec";

function clean(value, max = 300) {
  return String(value ?? "").trim().slice(0, max);
}

function base64Url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string" && req.body.trim()) return JSON.parse(req.body);
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  return raw ? JSON.parse(raw) : {};
}

async function getGoogleAccessToken(email, privateKey) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64Url(JSON.stringify({
    iss: email,
    scope: SHEETS_SCOPE,
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600,
  }));
  const signingInput = `${header}.${claim}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signingInput);
  const signature = signer.sign(privateKey.replace(/\\n/g, "\n"));
  const assertion = `${signingInput}.${base64Url(signature)}`;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Google OAuth failed (${res.status}): ${detail.slice(0, 200)}`);
  }
  const data = await res.json();
  return data.access_token;
}

async function appendViaServiceAccount(lead) {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;
  const range = process.env.GOOGLE_SHEET_RANGE || "Leads!A:I";
  if (!sheetId || !email || !privateKey) return false;

  const token = await getGoogleAccessToken(email, privateKey);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;
  const row = [
    lead.timestamp,
    lead.name,
    lead.shop,
    lead.phone,
    lead.device,
    lead.service,
    lead.fault,
    lead.channel,
    lead.sourceUrl,
  ];
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values: [row] }),
  });
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Google Sheets append failed (${res.status}): ${detail.slice(0, 200)}`);
  }
  return true;
}

async function appendViaWebhook(lead) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL || DEFAULT_WEBHOOK_URL;
  if (!webhookUrl) return false;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
    redirect: "follow",
  });
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Google Sheets webhook failed (${res.status}): ${detail.slice(0, 200)}`);
  }
  return true;
}

export default async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return res.status(400).json({ ok: false, error: "Invalid JSON payload" });
  }

  const lead = {
    timestamp: new Date().toISOString(),
    name: clean(body.name, 120),
    shop: clean(body.shop, 160),
    phone: clean(body.phone, 40),
    device: clean(body.device, 160),
    service: clean(body.service || "Not sure yet", 120),
    fault: clean(body.fault, 1500),
    channel: clean(body.channel || "web", 32),
    sourceUrl: clean(body.sourceUrl, 300),
  };

  if (!lead.name || !lead.shop || !lead.phone || !lead.device) {
    return res.status(400).json({ ok: false, error: "Missing required lead fields." });
  }

  try {
    const sentWebhook = await appendViaWebhook(lead);
    const sentService = sentWebhook ? true : await appendViaServiceAccount(lead);
    if (!sentService) {
      return res.status(503).json({
        ok: false,
        configured: false,
        error: "Google Sheets destination is not configured.",
      });
    }
    return res.status(200).json({ ok: true, saved: true });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : "Failed to save lead.",
    });
  }
}
