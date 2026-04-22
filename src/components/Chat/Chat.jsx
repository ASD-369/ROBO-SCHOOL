import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../../hooks/useChat';
import styles from './Chat.module.css';

const Chat = ({ userId, userName }) => {
    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const typingTimeoutRef = useRef(null);
    
    const { messages, users, isConnected, typingUsers, sendMessage, sendTyping } = useChat(userId, userName);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = () => {
        if (inputMessage.trim()) {
            sendMessage(inputMessage);
            setInputMessage('');
            handleTyping(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleTyping = (typing) => {
        if (typing !== isTyping) {
            setIsTyping(typing);
            sendTyping(typing);
        }
        
        if (typingTimeoutRef.current) {
            clearTimeout(typingTimeoutRef.current);
        }
        
        if (typing) {
            typingTimeoutRef.current = setTimeout(() => {
                setIsTyping(false);
                sendTyping(false);
            }, 1000);
        }
    };

    const handleInputChange = (e) => {
        setInputMessage(e.target.value);
        handleTyping(true);
    };

    return (
        <div className={styles.chatContainer}>
            <div className={styles.chatHeader}>
                <h3>Чат</h3>
                <div className={styles.status}>
                    {isConnected ? 'Онлайн' : 'Офлайн'}
                </div>
            </div>
            
            <div className={styles.chatMain}>
                <div className={styles.userList}>
                    <h4>Участники ({users.length})</h4>
                    <div className={styles.users}>
                        {users.map(user => (
                            <div key={user.id} className={styles.user}>
                                <span className={styles.userAvatar}>
                                    {user.name.charAt(0).toUpperCase()}
                                </span>
                                <span className={styles.userName}>
                                    {user.name}
                                    {user.id === userId && ' (Вы)'}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.messagesArea}>
                    <div className={styles.messagesList}>
                        {messages.length === 0 ? (
                            <div className={styles.emptyMessages}>
                                Напишите первое сообщение
                            </div>
                        ) : (
                            messages.map((msg, index) => (
                                <div 
                                    key={index} 
                                    className={`${styles.message} ${msg.userId === userId ? styles.myMessage : styles.otherMessage}`}
                                >
                                    <div className={styles.messageHeader}>
                                        <span className={styles.messageAuthor}>{msg.userName}</span>
                                        <span className={styles.messageTime}>{msg.timestamp}</span>
                                    </div>
                                    <div className={styles.messageText}>{msg.text}</div>
                                </div>
                            ))
                        )}
                        {typingUsers.length > 0 && (
                            <div className={styles.typingIndicator}>
                                {typingUsers.join(', ')} печатает...
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                    
                    <div className={styles.inputArea}>
                        <textarea
                            value={inputMessage}
                            onChange={handleInputChange}
                            onKeyPress={handleKeyPress}
                            placeholder="Напишите сообщение..."
                            className={styles.messageInput}
                            rows="2"
                        />
                        <button 
                            onClick={handleSend} 
                            className={styles.sendButton}
                            disabled={!isConnected || !inputMessage.trim()}
                        >
                            Отправить
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chat;