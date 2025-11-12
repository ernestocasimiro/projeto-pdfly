
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import { createServer } from "./index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = createServer();
const port = process.env.PORT || 3000;

// Caminho da pasta do build do cliente (SPA)
const distPath = path.join(__dirname, "../spa");

// Servir arquivos estáticos (JS, CSS, imagens, etc)
app.use(express.static(distPath));

// Rota fallback — importante: usar express "wildcard" com expressão regular
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
