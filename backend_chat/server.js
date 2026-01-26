const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

// Agregar ruta de prueba para verificar conectividad HTTP
app.get('/', (req, res) => {
    res.send('<h1>✅ Servidor de Chat ONLINE</h1><p>Si ves esto, tu celular ve a tu PC.</p>');
});

const io = new Server(server, {
    cors: {
        origin: "*",
    }
});

io.on('connection', (socket) => {
    console.log(`🟢 Usuario conectado: ${socket.id}`);

    socket.on('chat message', (msg) => {
        // console.log('📩 Mensaje:', msg);
        // Retransmitir a TODOS (broadcast)
        io.emit('chat message', msg);
    });

    socket.on('disconnect', () => {
        console.log(`🔴 Usuario desconectado: ${socket.id}`);
    });
});

const PORT = 4050; // Puerto menos común
server.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Servidor chat listo en puerto ${PORT}`);
});
