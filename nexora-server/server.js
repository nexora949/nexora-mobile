
const http = require("http");

const HOST = "127.0.0.1";
const PORT = 3001;
const OLLAMA_URL = "http://127.0.0.1:11434";

const ALLOWED_ORIGINS = new Set([
  "https://nexora949.github.io",
  "http://localhost:5500",
  "http://127.0.0.1:5500"
]);

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin;

  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    res.writeHead(403);
    return res.end(JSON.stringify({ error: "Origin nicht erlaubt." }));
  }

  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }

  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  if (req.socket.remoteAddress !== "127.0.0.1" &&
      req.socket.remoteAddress !== "::1" &&
      req.socket.remoteAddress !== "::ffff:127.0.0.1") {
    res.writeHead(403);
    return res.end(JSON.stringify({ error: "Nur lokale Zugriffe erlaubt." }));
  }

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === "GET" && req.url === "/api/health") {
    return res.end(JSON.stringify({
      status: "online",
      service: "NEXORA LOCAL AI BRIDGE"
    }));
  }

  if (req.method === "POST" && req.url === "/api/chat") {
    let body = "";
    let tooLarge = false;

    req.on("data", chunk => {
      body += chunk;

      if (body.length > 20000) {
        tooLarge = true;
        res.writeHead(413);
        res.end(JSON.stringify({ error: "Anfrage zu groß." }));
        req.destroy();
      }
    });

    req.on("end", async () => {
      if (tooLarge) return;

      try {
        const data = JSON.parse(body);
        const message = String(data.message || "").trim();

        if (!message || message.length > 4000) {
          res.writeHead(400);
          return res.end(JSON.stringify({
            error: "Nachricht fehlt oder ist zu lang."
          }));
        }

        const response = await fetch(`${OLLAMA_URL}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "llama3.2:latest",
            stream: false,
            messages: [
              {
                role: "system",
                content: "Du bist NEXORA, ein ruhiger, professioneller, analytischer und höflicher KI-Assistent. Antworte standardmäßig auf Deutsch. Sei klar und lösungsorientiert. Behaupte niemals, Aktionen ausgeführt zu haben, die du nicht ausgeführt hast. Führe keine externen Aktionen aus."
              },
              { role: "user", content: message }
            ]
          })
        });

        if (!response.ok) {
          throw new Error("Ollama antwortet mit HTTP " + response.status);
        }

        const result = await response.json();

        return res.end(JSON.stringify({
          reply: result.message?.content || "Keine Antwort erhalten."
        }));
      } catch (error) {
        if (!res.headersSent) res.writeHead(502);
        return res.end(JSON.stringify({
          error: "KI-Verbindung fehlgeschlagen: " + error.message
        }));
      }
    });

    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Nicht gefunden." }));
});

server.listen(PORT, HOST, () => {
  console.log("NEXORA LOCAL AI BRIDGE läuft.");
  console.log(`Adresse: http://${HOST}:${PORT}`);
  console.log("Nur lokale Zugriffe sind erlaubt.");
  console.log("Beenden mit STRG + C");
});
