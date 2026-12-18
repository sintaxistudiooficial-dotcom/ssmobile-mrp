# Servidor de voz (WebSocket)
Relé de audio por salas. Súbelo a Render (Web Service, Node): Build `npm install`, Start `npm start`.
Variables opcionales: `VOICE_TOKEN` (si lo pones, añade `?token=` a la dirección en config; ver abajo).
En el instalador, `config.json` → `"voiceUrl": "wss://tu-nombre.onrender.com"`. Cada jugador también puede escribirla en la configuración inicial.
Nota: en el plan gratuito de Render el servicio se duerme tras unos minutos sin uso; la primera llamada tarda en conectar.
Audio: PCM 16 bit, 16 kHz, mono, en tramas binarias. Si tu servidor de la radio usa otro protocolo, dime cuál y adapto el cliente.
