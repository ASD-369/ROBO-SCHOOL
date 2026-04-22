import React, { useState, useRef, useEffect } from 'react';
import styles from './CodeInput.module.css';

const CodeInput = ({ onComplete, error: serverError, length = 6, isLoading }) => {
    const [code, setCode] = useState(Array(length).fill(''));
    const [activeIndex, setActiveIndex] = useState(0);
    const inputRefs = useRef([]);

    useEffect(() => {
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (index, value) => {
        if (value && !/^\d+$/.test(value)) return;

        const newCode = [...code];
        
        if (value.length > 1) {
            const digits = value.split('').slice(0, length - index);
            digits.forEach((digit, i) => {
                if (index + i < length) {
                    newCode[index + i] = digit;
                }
            });
            setCode(newCode);
            
            const lastFilledIndex = Math.min(index + digits.length - 1, length - 1);
            if (lastFilledIndex < length - 1) {
                inputRefs.current[lastFilledIndex + 1]?.focus();
            } else {
                inputRefs.current[lastFilledIndex]?.blur();
                const fullCode = newCode.join('');
                if (fullCode.length === length && onComplete && !isLoading) {
                    onComplete(fullCode);
                }
            }
            return;
        }

        newCode[index] = value;
        setCode(newCode);

        if (value && index < length - 1) {
            inputRefs.current[index + 1]?.focus();
            setActiveIndex(index + 1);
        }
        
        const fullCode = newCode.join('');
        if (fullCode.length === length && !newCode.includes('')) {
            if (onComplete && !isLoading) {
                onComplete(fullCode);
            }
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace') {
            if (code[index] === '' && index > 0) {
                const newCode = [...code];
                newCode[index - 1] = '';
                setCode(newCode);
                inputRefs.current[index - 1]?.focus();
                setActiveIndex(index - 1);
            } else if (code[index] !== '') {
                const newCode = [...code];
                newCode[index] = '';
                setCode(newCode);
            }
        }
        
        if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
            e.preventDefault();
            navigator.clipboard.readText().then(text => {
                const digits = text.replace(/\D/g, '').slice(0, length);
                if (digits) {
                    const newCode = [...code];
                    digits.split('').forEach((digit, i) => {
                        if (index + i < length) {
                            newCode[index + i] = digit;
                        }
                    });
                    setCode(newCode);
                    
                    const lastIndex = Math.min(index + digits.length - 1, length - 1);
                    if (lastIndex < length - 1) {
                        inputRefs.current[lastIndex + 1]?.focus();
                    } else {
                        inputRefs.current[lastIndex]?.blur();
                        const fullCode = newCode.join('');
                        if (fullCode.length === length && onComplete && !isLoading) {
                            onComplete(fullCode);
                        }
                    }
                }
            });
        }
    };

    const handleFocus = (index) => {
        setActiveIndex(index);
    };

    const handleContainerClick = () => {
        if (isLoading) return;
        const firstEmptyIndex = code.findIndex(digit => digit === '');
        const focusIndex = firstEmptyIndex === -1 ? length - 1 : firstEmptyIndex;
        inputRefs.current[focusIndex]?.focus();
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>Подтверждение кода</h3>
                <p className={styles.subtitle}>
                    Введите код из {length} цифр, отправленный на вашу почту
                </p>
            </div>

            {serverError && (
                <div className={styles.serverError}>{serverError}</div>
            )}

            <div className={styles.codeContainer} onClick={handleContainerClick}>
                {code.map((digit, index) => (
                    <input
                        key={index}
                        ref={el => inputRefs.current[index] = el}
                        type="text"
                        inputMode="numeric"
                        pattern="\d*"
                        maxLength={length}
                        value={digit}
                        onChange={(e) => handleChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onFocus={() => handleFocus(index)}
                        className={`${styles.codeInput} ${activeIndex === index ? styles.active : ''} ${serverError ? styles.error : ''}`}
                        disabled={isLoading}
                        autoComplete="off"
                    />
                ))}
            </div>

            {isLoading && (
                <div className={styles.loading}>
                    <div className={styles.spinner}></div>
                    <span>Проверка кода...</span>
                </div>
            )}

            <div className={styles.hint}>
                <p>тестовый код: <strong>111111</strong></p>
            </div>
        </div>
    );
};

export default CodeInput;