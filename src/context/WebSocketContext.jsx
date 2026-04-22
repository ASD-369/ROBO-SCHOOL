import React, { createContext, useContext, useEffect, useState } from 'react';
import websocketService from '../services/websocket';

const WebSocketContext = createContext();

export const useWebSocketContext = () => {
    const context = useContext(WebSocketContext);
    if (!context) {
        throw new Error('useWebSocketContext must be used within WebSocketProvider');
    }
    return context;
};

export const WebSocketProvider = ({ children, userId }) => {
    const [isConnected, setIsConnected] = useState(false);
    const [lastMessage, setLastMessage] = useState(null);

    useEffect(() => {
        if (userId) {
            websocketService.connect(userId);
            
            const onConnected = () => setIsConnected(true);
            const onDisconnected = () => setIsConnected(false);
            const onMessage = (data) => setLastMessage(data);
            
            websocketService.on('connected', onConnected);
            websocketService.on('disconnected', onDisconnected);
            websocketService.on('message', onMessage);
            
            return () => {
                websocketService.off('connected', onConnected);
                websocketService.off('disconnected', onDisconnected);
                websocketService.off('message', onMessage);
                websocketService.disconnect();
            };
        }
    }, [userId]);

    const sendMessage = (type, data) => {
        websocketService.send(type, data);
    };

    return (
        <WebSocketContext.Provider value={{ isConnected, lastMessage, sendMessage }}>
            {children}
        </WebSocketContext.Provider>
    );
};