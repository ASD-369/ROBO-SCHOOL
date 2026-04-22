import { useState, useEffect, useCallback, useRef } from 'react';

export const useChat = (userId, userName) => {
    const [messages, setMessages] = useState([]);
    const [users, setUsers] = useState([]);
    const [isConnected, setIsConnected] = useState(false);
    const [typingUsers, setTypingUsers] = useState([]);
    const wsRef = useRef(null);
    const [myUserId, setMyUserId] = useState(null);

    useEffect(() => {
        const ws = new WebSocket('ws://localhost:8080');
        wsRef.current = ws;

        ws.onopen = () => {
            console.log('WebSocket подключен');
            setIsConnected(true);
        };

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            console.log('Получено:', data);

            switch (data.type) {
                case 'init':
                    setMyUserId(data.userId);
                    break;

                case 'private_message':
                    setMessages(prev => [...prev, {
                        userId: data.from,
                        userName: `Пользователь ${data.from}`,
                        text: data.message,
                        timestamp: new Date(data.timestamp).toLocaleTimeString()
                    }]);
                    break;

                case 'message_sent':
                    setMessages(prev => [...prev, {
                        userId: userId,
                        userName: userName,
                        text: data.message,
                        timestamp: new Date(data.timestamp).toLocaleTimeString()
                    }]);
                    break;

                case 'users_list':
                    setUsers(data.users);
                    break;

                case 'user_offline':
                    setUsers(prev => prev.filter(u => u.id !== data.userId));
                    break;

                case 'typing':
                    if (data.isTyping) {
                        setTypingUsers(prev => {
                            if (!prev.includes(data.userName)) {
                                return [...prev, data.userName];
                            }
                            return prev;
                        });
                    } else {
                        setTypingUsers(prev => prev.filter(name => name !== data.userName));
                    }
                    break;

                case 'error':
                    console.error('Ошибка:', data.message);
                    alert(data.message);
                    break;

                default:
                    console.log('Неизвестный тип:', data.type);
            }
        };

        ws.onerror = (error) => {
            console.error('WebSocket ошибка:', error);
            setIsConnected(false);
        };

        ws.onclose = () => {
            console.log('WebSocket отключен');
            setIsConnected(false);
        };

        const interval = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({ type: 'get_users' }));
            }
        }, 5000);

        return () => {
            clearInterval(interval);
            ws.close();
        };
    }, [userId, userName]);

    const sendMessage = useCallback((text) => {
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
            wsRef.current.send(JSON.stringify({
                type: 'broadcast',
                text: text
            }));
        } else {
            console.error('WebSocket не подключен');
            alert('Нет подключения к серверу');
        }
    }, []);

    const sendTyping = useCallback((isTyping) => {
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
            wsRef.current.send(JSON.stringify({
                type: 'typing',
                isTyping: isTyping,
                userName: userName
            }));
        }
    }, [userName]);

    return {
        messages,
        users,
        isConnected,
        typingUsers,
        sendMessage,
        sendTyping
    };
};