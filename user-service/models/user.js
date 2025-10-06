const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const { hashPassword } = require('../utils/password');

const User = sequelize.define('User', {
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
    },
    fullName: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
        notEmpty: true
    }
    },
    dateOfBirth: {
    type: DataTypes.DATE,
    allowNull: false
    },
    email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
        isEmail: true
    }
    },
    password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
        len: [6, 100]
    }
    },
    role: {
    type: DataTypes.ENUM('admin', 'user'),
    defaultValue: 'user',
    allowNull: false
    },
    status: {
    type: DataTypes.ENUM('active', 'blocked'),
    defaultValue: 'active',
    allowNull: false
    }
}, {
    hooks: {
    beforeCreate: async (user) => {
        user.password = await hashPassword(user.password);
    },
    beforeUpdate: async (user) => {
        if (user.changed('password')) {
        user.password = await hashPassword(user.password);
        }
    }
    }
});


User.prototype.checkPassword = async function(password) {
    const { comparePassword } = require('../utils/password');
    return await comparePassword(password, this.password);
};


User.prototype.generateToken = function() {
    const jwt = require('jsonwebtoken');
    return jwt.sign(
    { id: this.id, email: this.email, role: this.role },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '24h' }
    );
};

module.exports = User;