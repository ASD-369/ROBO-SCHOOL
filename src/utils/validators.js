export const validateEmail = (email) => {
    if (!email) return 'Email обязателен';
    if (!/\S+@\S+\.\S+/.test(email)) return 'Введите корректный email';
    return '';
};

export const validatePassword = (password) => {
    if (!password) return 'Пароль обязателен';
    if (password.length < 6) return 'Пароль должен быть не менее 6 символов';
    return '';
};

export const validateName = (name) => {
    if (!name) return 'Имя обязательно';
    if (name.length < 2) return 'Имя должно содержать минимум 2 символа';
    return '';
};

export const validateConfirmPassword = (password, confirmPassword) => {
    if (!confirmPassword) return 'Подтверждение пароля обязательно';
    if (password !== confirmPassword) return 'Пароли не совпадают';
    return '';
};