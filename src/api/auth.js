// Мокированные запросы
export async function loginApi(payload) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const { email, password } = payload;
            
            // Разные сценарии ошибок
            if (email === "blocked@example.com") {
                reject({ status: 403, message: "Пользователь заблокирован" });
            } 
            else if (email === "server@example.com") {
                reject({ status: 500, message: "Ошибка сервера. Попробуйте позже" });
            } 
            else if (email === "network@example.com") {
                reject({ status: 0, message: "Ошибка сети. Проверьте подключение" });
            } 
            else if (password !== "123456") {
                reject({ status: 401, message: "Неверный email или пароль" });
            } 
            else {
                resolve({ 
                    success: true, 
                    userId: "user-1",
                    email: email,
                    name: email.split('@')[0]
                });
            }
        }, 1000);
    });
}

export async function registerApi(payload) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const { email, password, name } = payload;
            
            if (email === "existing@example.com") {
                reject({ status: 409, message: "Пользователь с таким email уже существует" });
            } 
            else if (password.length < 6) {
                reject({ status: 400, message: "Пароль должен быть не менее 6 символов" });
            }
            else {
                resolve({ 
                    success: true, 
                    userId: "user-" + Date.now(),
                    email: email,
                    name: name
                });
            }
        }, 1000);
    });
}