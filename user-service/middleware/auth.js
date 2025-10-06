const jwt = require('jsonwebtoken');
const { User } = require('../models');

const authenticateToken = async (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ error: 'Токен доступа не предоставлен' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        const user = await User.findByPk(decoded.id);
    
        if (!user || user.status === 'blocked') {
        return res.status(401).json({ error: 'Пользователь не найден или заблокирован' });
    }

        req.user = user;
        next();
    } catch (error) {
    return res.status(403).json({ error: 'Неверный токен' });
    }
};

const requireAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Требуются права администратора' });
    }
    next();
};

const requireAdminOrSelf = (req, res, next) => {
    const requestedUserId = parseInt(req.params.id);

    if (req.user.role !== 'admin' && req.user.id !== requestedUserId) {
        return res.status(403).json({ error: 'Доступ запрещен' });
    }
    next();
};

module.exports = { authenticateToken, requireAdmin, requireAdminOrSelf };