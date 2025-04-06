import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Favorite } from './favorite.model';
import { Recipe } from '../recipe/recipe.model';
import { Op } from 'sequelize';

@Injectable()
export class FavoriteService {
  constructor(@InjectModel(Favorite) private favoriteModel: typeof Favorite) {}

  async addFavorite(favorite: Partial<Favorite>) {
    const existing = await this.favoriteModel.findOne({
      where: {
        userEmail: favorite.userEmail,
        recipeId: favorite.recipeId,
      },
    });

    if (existing) {
      throw new HttpException('Рецепт уже в избранном', HttpStatus.CONFLICT);
    }

    return this.favoriteModel.create(favorite);
  }

  async getUserFavorites(userEmail: string) {
    const favorites = await Favorite.findAll({
      where: { userEmail },
      include: [Recipe], // <-- Это делает JOIN с таблицей Recipes
    });
  
    // Вернём только рецепты
    return favorites.map(fav => fav.recipe);
  }

  async removeFavorite(userEmail: string, recipeId: number) {
    return await Favorite.destroy({
      where: { userEmail, recipeId },
    });
  }
  
}
