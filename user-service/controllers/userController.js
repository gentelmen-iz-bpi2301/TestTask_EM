const { User } = require('../models');

const register = async (req, res) => {
    try {
        const { fullName, dateOfBirth, email, password, role = 'user' } = req.body;

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
        }

        const user = await User.create({
        fullName,
        dateOfBirth,
        email,
        password,
        role
    });


    const userResponse = {
        id: user.id,
        fullName: user.fullName,
        dateOfBirth: user.dateOfBirth,
        email: user.email,
        role: user.role,
        status: user.status
    };

    res.status(201).json({
        message: 'Пользователь успешно зарегистрирован',
        user: userResponse
    });
    } catch (error) {
        console.error('Ошибка регистрации:', error);
        res.status(500).json({ error: 'Ошибка при регистрации пользователя' });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
    
        if (!user) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }

        if (user.status === 'blocked') {
            return res.status(401).json({ error: 'Пользователь заблокирован' });
        }

        const isPasswordValid = await user.checkPassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }

        const token = user.generateToken();

        const userResponse = {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        status: user.status
        };

        res.json({
        message: 'Авторизация успешна',
        token,
        user: userResponse
        });
    } catch (error) {
        console.error('Ошибка авторизации:', error);
        res.status(500).json({ error: 'Ошибка при авторизации' });
    }
};

const getUserById = async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        const user = await User.findByPk(userId, {
        attributes: { exclude: ['password'] }
        });

        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        res.json(user);
    } catch (error) {
        console.error('Ошибка получения пользователя:', error);
        res.status(500).json({ error: 'Ошибка при получении пользователя' });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] },
            order: [['id', 'ASC']]
        });

        res.json(users);
    } catch (error) {
        console.error('Ошибка получения списка пользователей:', error);
        res.status(500).json({ error: 'Ошибка при получении списка пользователей' });
    }
};

const toggleUserStatus = async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        const user = await User.findByPk(userId, {
            attributes: { exclude: ['password'] }
        });

        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }


        if (req.user.role === 'admin') {
            user.status = user.status === 'active' ? 'blocked' : 'active';
        } else if (req.user.id === userId) {

            if (user.status === 'active') {
            user.status = 'blocked';
            } else {
            return res.status(403).json({ error: 'Вы не можете разблокировать себя самостоятельно' });
            }
        }

        await user.save();

        const action = user.status === 'blocked' ? 'заблокирован' : 'активирован';
        res.json({
            message: `Пользователь ${action}`,
            user: {
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            role: user.role,
            status: user.status
            }
        });
    } catch (error) {
        console.error('Ошибка изменения статуса пользователя:', error);
        res.status(500).json({ error: 'Ошибка при изменении статуса пользователя' });
    }
};

module.exports = {
    register,
    login,
    getUserById,
    getAllUsers,
    toggleUserStatus
};