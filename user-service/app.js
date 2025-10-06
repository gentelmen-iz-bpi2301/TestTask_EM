require('dotenv').config();
const express = require('express');
const { syncDatabase } = require('./models');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api', userRoutes);



app.use('*', (req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});


app.use((error, req, res, next) => {
    console.error('Необработанная ошибка:', error);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

const startServer = async () => {
    try {
        await syncDatabase();
        app.listen(PORT, () => {
        console.log(`Сервер запущен на порту ${PORT}`);
        console.log(`API доступно по адресу: http://localhost:${PORT}/api`);
    });
    } catch (error) {
        console.error('Ошибка запуска сервера:', error);
        process.exit(1);
    }
};

startServer();

module.exports = app;