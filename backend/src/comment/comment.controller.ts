import { Body, Controller, Get, Param, Post, Put, Delete } from '@nestjs/common';
import { CommentService } from './comment.service';

@Controller('comment')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  // Добавление комментария
  @Post('add')
  async addComment(@Body() body: { recipeId: number; userEmail: string; text: string; rating: number; userId: number }) {
    return this.commentService.addComment(
      body.recipeId,
      body.userEmail,
      body.text,
      body.rating,
      body.userId  // передаем userId
    );
  }
  

  // Получение комментариев для рецепта
  @Get('recipe/:id')
  async getComments(@Param('id') recipeId: number) {
    return this.commentService.getCommentsForRecipe(recipeId);
  }

  @Put(':id') // Используем commentId для редактирования комментария
  async editComment(
    @Param('id') commentId: number, // Получаем commentId из URL
    @Body() body: { text: string; rating: number; } 
  ) {
    return this.commentService.editComment(
      commentId,
      body.text,
      body.rating,
    );
  }
  
  

  // Удаление комментария
  @Delete(':id') // Используем commentId для удаления комментария
  async deleteComment(
    @Param('id') commentId: number, // Получаем commentId из URL
    @Body() body: { userEmail: string }
  ) {
    return this.commentService.deleteComment(commentId, body.userEmail);
  }
}