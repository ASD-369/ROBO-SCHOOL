export async function loginApi(payload) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const { email, password } = payload;
            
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
                    userId: "user-" + Date.now(),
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

export async function verifyCodeApi(payload) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const { code } = payload;
            
            if (code !== "111111") {
                reject({ status: 400, message: "Неверный код подтверждения" });
            } else {
                resolve({ success: true });
            }
        }, 1000);
    });
}

export async function updateProfileApi(payload) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ 
                success: true, 
                message: "Профиль успешно обновлен",
                data: payload
            });
        }, 800);
    });
}

export async function getUserStatsApi(userId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                success: true,
                data: {
                    courses: 5,
                    hours: 250,
                    certificates: 3,
                    achievements: [
                        { title: "Сертификат по робототехнике", date: "Март 2024", icon: "" },
                        { title: "Участник RoboFest 2024", date: "Февраль 2024", icon: "" },
                        { title: "Курс Arduino Pro", date: "Январь 2024", icon: "" }
                    ]
                }
            });
        }, 500);
    });
}

export async function getStatsApi() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                success: true,
                data: [
                    { number: '10', label: 'УЧИ: по различным направлениям по робототехнике' },
                    { number: '20', label: 'Школа, в которых запущена робототехника' },
                    { number: '100', label: 'Подвижная продукция курса повышения квалификации' },
                    { number: '10 000', label: 'Обучение для на базе собственных центров' }
                ]
            });
        }, 500);
    });
}

export async function getBenefitsApi() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                success: true,
                data: [
                    { title: 'Удостоверение', description: 'Данные права принадлежать работодателю для целей 12 и более образовательных учреждений.' },
                    { title: 'Знания', description: 'По самым разным учебным предметам, методических материалов и программного обеспечения.' },
                    { title: 'Практику', description: 'Восстановить уровень знаний по программам РЕО LAB (в офисной части онлайн форума).' }
                ]
            });
        }, 500);
    });
}

export async function getTrainersApi() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                success: true,
                data: [
                    { name: 'Ирина Лайм', description: 'преподаватель по робототехнике', icon: '' },
                    { name: 'Марина Орлова', description: 'преподаватель по робототехнике', icon: '' },
                    { name: 'Максим Петров', description: 'преподаватель по робототехнике', icon: '' },
                    { name: 'Константин Назаров', description: 'преподаватель по робототехнике', icon: '' },
                    { name: 'Лиза Весенняя', description: 'преподаватель по робототехнике', icon: '' }
                ]
            });
        }, 500);
    });
}