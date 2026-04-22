import React, { useState } from 'react';
import CodeInput from '../../components/Auth/CodeInput/CodeInput';
import { verifyCodeApi } from '../../api/auth';
import styles from './VerifyPage.module.css';

const VerifyPage = ({ email, onVerify, onBack, isRegistering }) => {
    const [error, setError] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);

    const handleCodeComplete = async (code) => {
        setError('');
        setIsVerifying(true);
        
        try {
            await verifyCodeApi({ code });
            onVerify();
        } catch (err) {
            setError(err.message || 'Неверный код подтверждения');
        } finally {
            setIsVerifying(false);
        }
    };

    return (
        <div className={styles.verifyPage}>
            <div className={styles.container}>
                <div className={styles.card}>
                    <button className={styles.backButton} onClick={onBack}>
                        ← Назад
                    </button>
                    
                    <CodeInput 
                        onComplete={handleCodeComplete}
                        error={error}
                        length={6}
                        isLoading={isVerifying}
                    />
                    
                    <div className={styles.emailInfo}>
                        Код отправлен на <strong>{email}</strong>
                        <div className={styles.testCode}>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VerifyPage;