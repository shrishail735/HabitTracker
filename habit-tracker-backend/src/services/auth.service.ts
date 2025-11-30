import { UserModel } from '../models/user.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS || 10);

export class AuthService {
  static async register(name: string, email: string, password: string) {
    const existing = await UserModel.findOne({ email });
    if (existing) {
      const err = new Error("Email already used") as any;
      err.status = 409;
      throw err};
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await UserModel.create({ name, email, passwordHash });
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    return { user, token };
  }

  static async login(email: string, password: string) {
    const user = await UserModel.findOne({ email });
    if (!user) {const err = new Error("Inavlid email") as any;
      err.status = 401;
      throw err
    };
    const ok = await bcrypt.compare(password, user.passwordHash);
   
    if (!ok)  { const err = new Error("Inavlid Password") as any;
      err.status = 401;
      throw err };
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    return { user, token };
  }

  static async getMe(userId: string) {
    return await UserModel.findById(userId).select('-passwordHash');
  }
}
