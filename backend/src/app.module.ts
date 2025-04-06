import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './user/user.model';
import { UserModule } from './user/user.module';
import { RecipeModule } from './recipe/recipe.module';
import { Recipe } from './recipe/recipe.model';
import { CommentModule } from './comment/comment.module';
import { Comment } from './comment/comment.model';
import { FavoriteModule } from './favorite/favority.module';
import { Favorite } from './favorite/favorite.model';
@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '123',  // поменяй на свой пароль
      database: 'culinary_book',
      models: [User, Recipe, Comment, Favorite],
    }),
    UserModule,
    RecipeModule,
    CommentModule,
    FavoriteModule,
  ],
})
export class AppModule {}
