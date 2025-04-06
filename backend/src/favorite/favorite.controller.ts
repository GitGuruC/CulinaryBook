import { Controller, Post, Body, Get, Param, Delete } from '@nestjs/common';
import { FavoriteService } from './favorite.service';
import { Favorite } from './favorite.model';

@Controller('favorite')
export class FavoriteController {
  constructor(private readonly favoriteService: FavoriteService) {}

  @Post('add')
  async addFavorite(@Body() favorite: Favorite) {
    return this.favoriteService.addFavorite(favorite);
  }

  @Get('user/:email')
  async getFavorites(@Param('email') email: string) {
    return this.favoriteService.getUserFavorites(email);
  }

  @Delete('remove/:email/:recipeId')
  async removeFavorite(@Param('email') email: string, @Param('recipeId') recipeId: number) {
    return this.favoriteService.removeFavorite(email, recipeId);
  }
}
