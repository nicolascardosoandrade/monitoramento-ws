// server.js
const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

// Cria servidor HTTP para servir o index.html
const server = http.createServer((req, res) => {
    if (req.url === '/') {
        const filePath = path.join(__dirname, 'public', 'index.html');
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Erro ao carregar o index.html');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    } else {
        res.writeHead(404);
        res.end('Página não encontrada');
    }
});

// Cria servidor WebSocket ligado ao mesmo servidor HTTP
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
    console.log('Cliente WebSocket conectado.');

    const sendData = setInterval(() => {
        const temperature = (Math.random() * 20 + 20).toFixed(2); // Temperatura entre 20 e 40

        const data = JSON.stringify({
            timestamp: new Date().toLocaleTimeString(),
            temperature: temperature
        });

        ws.send(data);
    }, 2000);

    ws.on('close', () => {
        console.log('Cliente WebSocket desconectado.');
        clearInterval(sendData);
    });

    ws.on('error', (error) => {
        console.error('Erro no WebSocket:', error);
    });
});

// Inicia o servidor na porta 8080
const PORT = 8080;
server.listen(PORT, () => {
    console.log(`Servidor HTTP + WebSocket iniciado em http://localhost:${PORT}`);
});
