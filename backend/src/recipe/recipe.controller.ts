import { Body, Controller, Get, Post, Put, Delete, Param, Query } from '@nestjs/common';
import { RecipeService } from './recipe.service';

@Controller('recipe')
export class RecipeController {
  constructor(private readonly recipeService: RecipeService) {}

  @Post('create')
  async createRecipe(
    @Body() body: { title: string; ingredients: string; steps: string; category: string; imageUrl?: string, userEmail?: string,}
  ) {
    console.log('User email:', body.userEmail); 
    // В controller
    console.log('Body of request:', body);

    // Передаем email пользователя в сервис для создания рецепта
    return this.recipeService.createRecipe(
      body.title,
      body.ingredients,
      body.steps,
      body.category,
      body.imageUrl,
      body.userEmail,
      // В controller

    );
  }


  @Get('all')
  async getAllRecipes(
    @Query('filter') filter?: string,
    @Query('search') search?: string,
  ) {
    return this.recipeService.getAllRecipes(filter, search);
  }

// Обновление рецепта
@Put(':id')
async updateRecipe(
  @Param('id') id: number,
  @Body() body: { title: string; ingredients: string; steps: string; category: string; imageUrl?: string, userEmail?: string }
) {
  console.log(`Обновление рецепта с ID: ${id}`);
  return this.recipeService.updateRecipe(
    id,
    body.title,
    body.ingredients,
    body.steps,
    body.category,
    body.imageUrl,
    body.userEmail
  );
}

// Удаление рецепта
@Delete(':id')
async deleteRecipe(@Param('id') id: number, @Body() body: { userEmail: string }) {
  return this.recipeService.deleteRecipe(id, body.userEmail);
}
}
