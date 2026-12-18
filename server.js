// Servidor de voz por WebSocket para las llamadas de Sintaxis OS.
// Cada llamada es una sala (id de llamada). Todo lo que envía un cliente se reenvía al resto de la sala.
// Despliegue en Render: Web Service, Build "npm install", Start "npm start". Render da la URL https://xxx.onrender.com → en el móvil: wss://xxx.onrender.com
const http = require('http');
const { WebSocketServer } = require('ws');
const PORT = process.env.PORT || 8080;
const TOKEN = process.env.VOICE_TOKEN || '';          // opcional: si lo pones, el cliente debe enviarlo
const MAX_ROOM = 2, MAX_FRAME = 64 * 1024;
const rooms = new Map();

const server = http.createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/plain' }); res.end('Sintaxis voice OK\n'); });
const wss = new WebSocketServer({ server, maxPayload: MAX_FRAME });

wss.on('connection', (ws, req) => {
  const u = new URL(req.url, 'http://x');
  const room = (u.searchParams.get('room') || '').slice(0, 64);
  if (!/^[\w-]{4,64}$/.test(room) || (TOKEN && u.searchParams.get('token') !== TOKEN)) return ws.close(1008, 'bad');
  let set = rooms.get(room); if (!set) rooms.set(room, set = new Set());
  if (set.size >= MAX_ROOM) return ws.close(1013, 'full');
  set.add(ws); ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });
  ws.on('message', (data, isBinary) => { for (const o of set) if (o !== ws && o.readyState === 1) o.send(data, { binary: isBinary }); });
  ws.on('close', () => { set.delete(ws); if (!set.size) rooms.delete(room); });
});
setInterval(() => { for (const ws of wss.clients) { if (!ws.isAlive) { ws.terminate(); continue; } ws.isAlive = false; ws.ping(); } }, 25000);
server.listen(PORT, () => console.log('voz en puerto', PORT));
