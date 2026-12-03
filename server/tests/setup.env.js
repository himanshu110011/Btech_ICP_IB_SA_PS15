// Dummy environment variables for Jest tests
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_jwt_secret_that_is_at_least_32_chars_long';
process.env.CLIENT_URL = 'http://localhost:5173';
process.env.MONGO_URI = 'mongodb://127.0.0.1:27017/test';
process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/test';