import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Comment } from './comment.model';
import { User } from '../user/user.model';

@Injectable()
export class CommentService {
  constructor(@InjectModel(Comment) private commentModel: typeof Comment) {}

  
  // Добавление комментария
  async addComment(
    recipeId: number,
    userEmail: string,
    text: string,
    rating: number,
    userId: number, // принимаем userId
  ) {
    try {
      return await this.commentModel.create({
        recipeId,
        userEmail,
        text,
        rating,
        userId, // сохраняем userId
      });
    } catch (error) {
      console.error("Ошибка при добавлении комментария:", error);
      throw new Error('Ошибка при добавлении комментария');
    }
  }
  

  // Получение комментариев для рецепта
  async getCommentsForRecipe(recipeId: number) {
    return this.commentModel.findAll({ where: { recipeId } });
  }

// Редактирование комментария
async editComment(commentId: number, text: string, rating: number) {
    try {
      const comment = await this.commentModel.findOne({ where: { id: commentId } });
  
      if (!comment) {
        throw new Error('Комментарий не найден');
      }
  
      // Обновляем только text и rating
      comment.set('text', text);
      comment.set('rating', rating);
  
      // Сохраняем изменения в базе данных
      await comment.save();
  
      console.log('Комментарий обновлен:', comment);
      return comment;
  
    } catch (error) {
      console.error('Ошибка при редактировании комментария:', error.message);
      throw new Error('Ошибка при редактировании комментария');
    }
  }
  
  
  
  // Удаление комментария
  async deleteComment(commentId: number, userEmail: string) {
    const comment = await this.commentModel.findOne({ where: { id: commentId } });
    
    if (!comment) {
      throw new Error('Комментарий не найден');
    }
    await comment.destroy();
    return { message: 'Комментарий удален' };
  }
  
}
