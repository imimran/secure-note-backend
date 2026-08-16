import bcrypt from 'bcryptjs';
import { UserRepository } from '../repositories/user.repository';
import { ApiError } from '../utils/api-error';
import { generateToken } from '../utils/jwt';
import { Role } from '../constants/roles';

export class AuthService {
  private userRepo = new UserRepository();

  async register(data: { username: string; email: string; password: string; role?: Role; interests?: string[] }) {
    const existingUser = await this.userRepo.findByEmail(data.email);
    if (existingUser) {
      throw new ApiError(400, 'Email is already registered');
    }

    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = await this.userRepo.create({
      username: data.username,
      email: data.email,
      passwordHash,
      role: data.role || Role.USER,
      interests: data.interests || []
    });

    const token = generateToken({ userId: user._id.toString(), role: user.role });
    return {
      user: { id: user._id, username: user.username, email: user.email, role: user.role, interests: user.interests },
      token
    };
  }

  async login(data: { email: string; password: string }) {
    const user = await this.userRepo.findByEmail(data.email);
    if (!user) {
      throw new ApiError(401, 'Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new ApiError(401, 'Invalid credentials');
    }

    const token = generateToken({ userId: user._id.toString(), role: user.role });
    return {
      user: { id: user._id, username: user.username, email: user.email, role: user.role },
      token
    };
  }
}