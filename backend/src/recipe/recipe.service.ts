import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Recipe } from './recipe.model';
import { Op } from 'sequelize';
@Injectable()
export class RecipeService {
  constructor(@InjectModel(Recipe) private recipeModel: typeof Recipe) {}

  // Создание рецепта с сохранением email пользователя
  async createRecipe(
    title: string, 
    ingredients: string, 
    steps: string, 
    category: string, 
    imageUrl?: string, 
    userEmail?: string,
  ) {
    console.log('Creating recipe for user:', userEmail);
    return this.recipeModel.create({
      title,
      ingredients,
      steps,
      category,
      imageUrl, 
      userEmail,
    });
  }

  async getAllRecipes(filter?: string, search?: string) {
    const where: any = {};

    // Фильтрация по категории
    if (filter) {
      where.category = filter;
    }

    // Поиск по названию или ингредиентам
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { ingredients: { [Op.iLike]: `%${search}%` } },
      ];
    }

    return this.recipeModel.findAll({ where });
  }

  // Обновление рецепта
  async updateRecipe(
    id: number,
    title: string, 
    ingredients: string, 
    steps: string, 
    category: string, 
    imageUrl?: string, 
    userEmail?: string
  ) {
    const recipe = await this.recipeModel.findOne({ where: { id } });
    if (!recipe) {
      throw new Error('Рецепт не найден');
    }


    return recipe.update({
      title,
      ingredients,
      steps,
      category,
      imageUrl,
    });
  }

  // Удаление рецепта
  async deleteRecipe(id: number, userEmail: string) {
    const recipe = await this.recipeModel.findByPk(id);
    if (!recipe) {
      throw new Error('Рецепт не найден');
    }

    await recipe.destroy();
    return { message: 'Рецепт удален' };
  }
}
