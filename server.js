const WebSocket = require('ws');
const net = require('net');

const PORT = process.env.PORT || 10000;
const wss = new WebSocket.Server({ port: PORT });

console.log(`🚀 Serveur Pont WebSocket-SSH lancé sur le port ${PORT}`);

wss.on('connection', (ws) => {
    console.log("🔌 Nouvelle connexion WebSocket reçue ! Aiguillage vers SSH...");

    const sshSocket = net.connect(22, '127.0.0.1', () => {
        console.log("🟢 Connecté au serveur SSH interne.");
    });

    ws.on('message', (data) => {
        sshSocket.write(data);
    });

    sshSocket.on('data', (data) => {
        ws.send(data);
    });

    ws.on('close', () => {
        console.log("🔴 Connexion WebSocket fermée.");
        sshSocket.end();
    });

    sshSocket.on('close', () => {
        console.log("🔴 Connexion SSH interne fermée.");
        ws.close();
    });

    ws.on('error', (err) => console.error("❌ Erreur WS:", err.message));
    sshSocket.on('error', (err) => console.error("❌ Erreur SSH:", err.message));
});
