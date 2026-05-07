# tershar-relay-service

Relay service for `tershar`.

This service is responsible for:
- creating temporary terminal sharing sessions
- managing session codes
- relaying terminal input/output between peers
- acting as the transport layer for Phase 1

Phase 1 uses a WebSocket relay architecture.
Future versions will move toward WebRTC peer-to-peer connections.

---

## Architecture

CLI ↔ Relay Service ↔ Browser

- CLI streams terminal output
- Browser sends terminal input
- Relay service forwards messages between both peers

---

## Tech Stack

- Node.js
- WebSocket (`ws`)
- UUID / session codes

---

## Features

- Session-based terminal sharing
- 6-digit connection codes
- Real-time terminal relay
- Lightweight architecture
- Easy to debug and extend

---

## Installation

```bash
npm install
````

---

## Run Locally

```bash
npm start
```

or

```bash
node server.js
```

---

## Example Flow

### Host

CLI creates a session:

```json
{
  "type": "create"
}
```

Server response:

```json
{
  "type": "created",
  "code": "482193"
}
```

---

### Browser Joins

```json
{
  "type": "join",
  "code": "482193"
}
```

---

### Terminal Streaming

```json
{
  "type": "output",
  "data": "ls -la\n"
}
```

```json
{
  "type": "input",
  "data": "cd /\n"
}
```

---

## Current Status

✅ Phase 1 Complete

* Relay architecture working
* Browser terminal connection working
* Real-time streaming working

🚧 Planned (Phase 2)

* WebRTC transport
* NAT traversal
* STUN/TURN integration
* Peer-to-peer connections

---

## Related Repositories

* CLI Tool:
  [https://github.com/K12-K/tershar-relay-cli-tool](https://github.com/K12-K/tershar-relay-cli-tool)

* Web App:
  [https://github.com/K12-K/tershar-relay-web-app](https://github.com/K12-K/tershar-relay-web-app)

---

## Vision

`tershar` aims to make terminal sharing feel instant:

```bash
tershar
# → Code: 123456
# → Share the code
# → Connected
```

No port forwarding.
No complex SSH setup.
Eventually peer-to-peer.

---

## License

MIT

---
