# User Management Service

Сервис для управления пользователями с аутентификацией и авторизацией на основе JWT токенов.

##  Функциональность

- Регистрация пользователей
-  Авторизация с JWT токенами
-  Получение информации о пользователе
-  Управление списком пользователей (для администраторов)
-  Блокировка/разблокировка пользователей
-  Ролевая модель (admin/user)
-  Валидация данных
-  Безопасное хранение паролей

##  Технологии

- **Backend**: Node.js + Express.js
- **Database**: SQLite + Sequelize ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Environment Variables**: dotenv

##  API Endpoints

### Публичные endpoints

| Метод | Endpoint | Описание |
|-------|----------|-----------|
| `POST` | `/api/register` | Регистрация нового пользователя |
| `POST` | `/api/login` | Авторизация пользователя |

### Защищенные endpoints (требуют JWT токен)

| Метод | Endpoint | Права доступа | Описание |
|-------|----------|---------------|-----------|
| `GET` | `/api/users/:id` | Admin или владелец | Получить пользователя по ID |
| `GET` | `/api/users` | Только Admin | Получить список всех пользователей |
| `PATCH` | `/api/users/:id/status` | Admin или владелец | Блокировка/разблокировка пользователя |

##  Быстрый старт

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка окружения

Создайте файл `.env` в корне проекта:

```env
PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=development
```

### 3. Запуск сервера

```bash
# Development режим с auto-reload
npm run dev

# Production режим
npm start
```

Сервер будет доступен по адресу: `http://localhost:5000`

##  Примеры использования API

### 1. Регистрация пользователя

**Request:**
```bash
POST /api/register
Content-Type: application/json

{
  "fullName": "Иван Иванов",
  "dateOfBirth": "1990-01-01",
  "email": "user@example.com",
  "password": "password123",
  "role": "user"
}
```

**Response:**
```json
{
  "message": "Пользователь успешно зарегистрирован",
  "user": {
    "id": 1,
    "fullName": "Иван Иванов",
    "dateOfBirth": "1990-01-01T00:00:00.000Z",
    "email": "user@example.com",
    "role": "user",
    "status": "active",
    "createdAt": "2024-01-01T12:00:00.000Z",
    "updatedAt": "2024-01-01T12:00:00.000Z"
  }
}
```

### 2. Авторизация

**Request:**
```bash
POST /api/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Авторизация успешна",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "fullName": "Иван Иванов",
    "email": "user@example.com",
    "role": "user",
    "status": "active"
  }
}
```

### 3. Получение пользователя по ID

**Request:**
```bash
GET /api/users/1
Authorization: Bearer <your-jwt-token>
```

### 4. Получение всех пользователей (только для admin)

**Request:**
```bash
GET /api/users
Authorization: Bearer <admin-jwt-token>
```

### 5. Блокировка пользователя

**Request:**
```bash
PATCH /api/users/1/status
Authorization: Bearer <jwt-token>
```

##  Модель пользователя

Поле | Тип | Обязательное | Описание
-----|-----|--------------|----------
`id` | Integer | Да | Уникальный идентификатор
`fullName` | String | Да | ФИО пользователя
`dateOfBirth` | Date | Да | Дата рождения
`email` | String | Да | Email (уникальный)
`password` | String | Да | Пароль (мин. 6 символов)
`role` | Enum | Да | Роль: `admin` или `user`
`status` | Enum | Да | Статус: `active` или `blocked`

## 🗄 База данных

Проект использует SQLite с Sequelize ORM. База данных автоматически создается при первом запуске в файле `database.sqlite`.

### Автоматически создаваемые тестовые данные

При первом запуске создается тестовый администратор:
- **Email**: `admin@example.com`
- **Пароль**: `admin123`
- **Роль**: `admin`

## Безопасность

- Пароли хешируются с использованием bcryptjs
- JWT токены с сроком действия 24 часа
- Валидация всех входных данных
- Ролевая модель доступа
- Защита от массового присвоения

##  Структура проекта

```
user-service/
├── app.js                 # Главный файл приложения
├── package.json
├── .env                  # Переменные окружения
├── config/
│   └── database.js       # Конфигурация базы данных
├── models/
│   ├── index.js          # Инициализация моделей
│   └── user.js           # Модель пользователя
├── middleware/
│   ├── auth.js           # Аутентификация и авторизация
│   └── validation.js     # Валидация данных
├── controllers/
│   └── userController.js # Логика обработки запросов
├── routes/
│   └── userRoutes.js     # Маршруты API
└── database.sqlite       # Файл базы данных (создается автоматически)
```

##  Разработка

### Добавление новых функций

1. Создайте модель в папке `models/`
2. Добавьте маршруты в `routes/`
3. Реализуйте логику в `controllers/`
4. Добавьте middleware для валидации и авторизации

### Логирование

Логи выводятся в консоль и включают информацию о:
- Запуске/остановке сервера
- Ошибках базы данных
- Ошибках аутентификации
- Создании тестовых данных

##  Лицензия

MIT License

##  Автор

Разработано в рамках тестового задания

