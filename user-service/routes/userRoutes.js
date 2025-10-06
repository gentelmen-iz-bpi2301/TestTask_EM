const express = require('express');
const router = express.Router();
const {
    register,
    login,
    getUserById,
    getAllUsers,
    toggleUserStatus
} = require('../controllers/userController');
const {
    authenticateToken,
    requireAdmin,
    requireAdminOrSelf
} = require('../middleware/auth');
const {
    validateRegistration,
    validateLogin
} = require('../middleware/validation');


router.post('/register', validateRegistration, register);
router.post('/login', validateLogin, login);


router.get('/users/:id', authenticateToken, requireAdminOrSelf, getUserById);
router.get('/users', authenticateToken, requireAdmin, getAllUsers);
router.patch('/users/:id/status', authenticateToken, requireAdminOrSelf, toggleUserStatus);

module.exports = router;