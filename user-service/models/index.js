const { sequelize } = require('../config/database');
const User = require('./user');

const models = {
    User
};


const syncDatabase = async () => {
    try {
        await sequelize.sync({ force: false });
        console.log('База данных синхронизирована');
    } catch (error) {
        console.error('Ошибка синхронизации базы данных:', error);
    }
};

module.exports = {
    ...models,
    sequelize,
    syncDatabase
};