const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const DATA_FILE = path.join(__dirname, "data.json");

let webhooks = [];

try {
  if (fs.existsSync(DATA_FILE)) {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    webhooks = JSON.parse(raw || "[]");
  }
} catch (err) {
  console.error("Failed to load existing data:", err);
}

app.use(express.json());

app.get("/", (req, res) => {
  console.log("Health check accessed");
  res.send("Healthy");
});

app.post("/webhook", (req, res) => {
  console.log("Received webhook:", req.body);
  const { id, mensagem } = req.body || {};

  if (typeof id !== "number" || typeof mensagem !== "string") {
    return res
      .status(400)
      .json({ error: "Payload must be { id: number, mensagem: string }" });
  }

  const entry = { id, mensagem, receivedAt: new Date().toISOString() };
  if (webhooks.find((wh) => wh.id === id)) {
    return res
      .status(409)
      .json({ error: "Webhook with this ID already exists" });
  }
  webhooks.push(entry);

  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(webhooks, null, 2));
  } catch (err) {
    console.error("Failed to persist data:", err);
    return res.status(500).json({ error: "Failed to save webhook" });
  }

  return res.status(201).json({ ok: true, entry });
});

app.get("/mensagens", (req, res) => {
  return res.json(webhooks);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
