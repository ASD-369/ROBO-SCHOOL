import { WebSocketServer } from 'ws';
import http from 'http';

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>WebSocket сервер запущен!</h1>');
    }
});

const wss = new WebSocketServer({ server });
const clients = new Map();
let nextUserId = 1;

wss.on('connection', (ws) => {
    const userId = `user_${nextUserId++}`;
    clients.set(userId, ws);
    
    console.log(`Пользователь ${userId} подключился. Всего клиентов: ${clients.size}`);

    ws.send(JSON.stringify({
        type: 'init',
        userId: userId,
        message: 'Вы подключены к чату'
    }));

    const newUserMessage = JSON.stringify({
        type: 'user_online',
        userId: userId,
        userName: `Пользователь ${userId}`
    });
    
    clients.forEach((client, id) => {
        if (id !== userId && client.readyState === 1) {
            client.send(newUserMessage);
        }
    });

    ws.on('message', (data) => {
        try {
            const message = JSON.parse(data.toString());
            console.log(`Получено от ${userId}:`, message);

            switch (message.type) {
                case 'private_message':
                    const targetWs = clients.get(message.to);
                    if (targetWs && targetWs.readyState === 1) {
                        targetWs.send(JSON.stringify({
                            type: 'private_message',
                            from: userId,
                            message: message.text,
                            timestamp: new Date().toISOString()
                        }));
                        
                        ws.send(JSON.stringify({
                            type: 'message_sent',
                            to: message.to,
                            message: message.text,
                            timestamp: new Date().toISOString()
                        }));
                    } else {
                        ws.send(JSON.stringify({
                            type: 'error',
                            message: 'Пользователь не найден или не в сети'
                        }));
                    }
                    break;

                case 'broadcast':
                    const broadcastMessage = JSON.stringify({
                        type: 'private_message',
                        from: userId,
                        message: message.text,
                        timestamp: new Date().toISOString()
                    });
                    
                    clients.forEach((client, id) => {
                        if (id !== userId && client.readyState === 1) {
                            client.send(broadcastMessage);
                        }
                    });

                    ws.send(JSON.stringify({
                        type: 'message_sent',
                        to: 'all',
                        message: message.text,
                        timestamp: new Date().toISOString()
                    }));
                    break;

                case 'typing':
                    const typingMessage = JSON.stringify({
                        type: 'typing',
                        userId: userId,
                        userName: `Пользователь ${userId}`,
                        isTyping: message.isTyping
                    });
                    
                    clients.forEach((client, id) => {
                        if (id !== userId && client.readyState === 1) {
                            client.send(typingMessage);
                        }
                    });
                    break;

                case 'get_users':
                    const usersList = Array.from(clients.keys())
                        .filter(id => id !== userId)
                        .map(id => ({ 
                            id, 
                            name: `Пользователь ${id}` 
                        }));
                    
                    ws.send(JSON.stringify({
                        type: 'users_list',
                        users: usersList
                    }));
                    break;

                default:
                    console.log('Неизвестный тип сообщения:', message.type);
            }
        } catch (error) {
            console.error('Ошибка обработки сообщения:', error);
            ws.send(JSON.stringify({
                type: 'error',
                message: 'Ошибка обработки сообщения'
            }));
        }
    });

    ws.on('close', () => {
        clients.delete(userId);
        console.log(`Пользователь ${userId} отключился. Осталось клиентов: ${clients.size}`);

        const offlineMessage = JSON.stringify({
            type: 'user_offline',
            userId: userId,
            message: `Пользователь ${userId} покинул чат`
        });
        
        clients.forEach((client) => {
            if (client.readyState === 1) {
                client.send(offlineMessage);
            }
        });
    });

    ws.on('error', (error) => {
        console.error(`Ошибка WebSocket для ${userId}:`, error);
    });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
    console.log(`WebSocket сервер запущен на порту ${PORT}`);
    console.log(`Адрес: ws://localhost:${PORT}`);
    console.log(`Чат готов к работе!`);
});