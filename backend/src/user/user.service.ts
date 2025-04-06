import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
  constructor(@InjectModel(User) private userModel: typeof User) {}

  async register(email: string, password: string) {
    try {
      // Проверяем, существует ли пользователь с таким email
      const existingUser = await this.userModel.findOne({ where: { email } });

      if (existingUser) {
        throw new Error('User already exists');
      }

      // Хешируем пароль
      const hashedPassword = await bcrypt.hash(password, 10);

      // Создаем нового пользователя
      const user = this.userModel.build({ email, password: hashedPassword });

      // Сохраняем нового пользователя в базе данных
      await user.save();

      return { message: 'User registered successfully' };
    } catch (error) {
      console.error('Error during registration:', error);
      throw new Error('Registration failed');
    }
  }

  async login(email: string, password: string) {
    const user = await this.userModel.findOne({ where: { email } });
  
    if (!user) {
      throw new Error('User not found');
    }
  
    // Доступ к данным через dataValues
    const userPassword = user.dataValues.password;
    const isPasswordValid = await bcrypt.compare(password, userPassword);
  
    if (!isPasswordValid) {
      throw new Error('Invalid password');
    }
  
    return { message: 'Login successful' };
  }
  
}
