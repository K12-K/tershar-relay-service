import { WebSocketServer } from "ws";
import { v4 as uuid } from "uuid";

const wss = new WebSocketServer({ port: 8080 });

const sessions = new Map(); // code -> { host, client }

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

wss.on("connection", (ws) => {
  ws.on("message", (msg) => {
    const data = JSON.parse(msg);

    // Host creates session
    if (data.type === "create") {
      const code = generateCode();

      sessions.set(code, { host: ws, client: null });

      ws.send(JSON.stringify({ type: "created", code }));

      return;
    }

    // Client joins
    if (data.type === "join") {
      const session = sessions.get(data.code);

      if (!session || session.client) {
        ws.send(JSON.stringify({ type: "error", message: "Invalid code" }));
        return;
      }

      session.client = ws;

      ws.send(JSON.stringify({ type: "joined" }));
      session.host.send(JSON.stringify({ type: "connected" }));

      return;
    }

    // Relay messages
    if (data.type === "relay") {
      const session = [...sessions.values()].find(
        s => s.host === ws || s.client === ws
      );

      if (!session) return;

      const target = session.host === ws ? session.client : session.host;

      if (target) {
        target.send(JSON.stringify(data.payload));
      }
    }
  });

  ws.on("close", () => {
    for (const [code, session] of sessions.entries()) {
      if (session.host === ws || session.client === ws) {
        sessions.delete(code);
      }
    }
  });
});

console.log("Server running on ws://localhost:8080");