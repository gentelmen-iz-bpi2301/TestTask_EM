const validateRegistration = (req, res, next) => {
    const { fullName, dateOfBirth, email, password } = req.body;

    if (!fullName || !dateOfBirth || !email || !password) {
    return res.status(400).json({ error: 'Все поля обязательны для заполнения' });
    }

    if (password.length < 6) {
    return res.status(400).json({ error: 'Пароль должен содержать минимум 6 символов' });
    }

    if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Некорректный email' });
    }

    next();
};

const validateLogin = (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
    return res.status(400).json({ error: 'Email и пароль обязательны' });
    }

    next();
};

const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

module.exports = { validateRegistration, validateLogin };