import mongoose from 'mongoose';
import { connectDatabase } from '../config/database.js';
import { env, validateEnv } from '../config/env.js';
import { User } from '../models/user.model.js';

async function seedAdmin() {
  validateEnv();
  await connectDatabase();

  const user = (await User.findOne({ email: env.adminEmail })) || new User({ email: env.adminEmail });
  user.name = env.adminName;
  user.passwordHash = env.adminPassword;
  user.role = 'ADMIN';
  const isNew = user.isNew;
  await user.save();

  console.log(isNew ? 'Admin user created.' : 'Admin user updated.');
}

seedAdmin()
  .catch((error) => {
    console.error('Unable to seed admin user:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
