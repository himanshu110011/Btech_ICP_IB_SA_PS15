export default {
  testEnvironment: 'node',
  testMatch: ['<rootDir>/tests/**/*.test.js'],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  // Ye line add karo dummy env variables ke liye
  setupFiles: ['<rootDir>/tests/setup.env.js'], 
  testTimeout: 30000,
  transform: {},
};