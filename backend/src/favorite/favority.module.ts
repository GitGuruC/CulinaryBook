// src/favorite/favorite.module.ts
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Favorite } from './favorite.model';
import { FavoriteController } from './favorite.controller';
import { FavoriteService } from './favorite.service';
import { Recipe } from '../recipe/recipe.model';

@Module({
  imports: [SequelizeModule.forFeature([Favorite, Recipe])],
  controllers: [FavoriteController],
  providers: [FavoriteService],
})
export class FavoriteModule {}
