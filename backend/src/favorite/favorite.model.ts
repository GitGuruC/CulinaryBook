import { Column, Model, Table, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Recipe } from '../recipe/recipe.model';

@Table
export class Favorite extends Model {
  @Column
  declare userEmail: string;  // ✅ используем declare

  @ForeignKey(() => Recipe)
  @Column
  declare recipeId: number;   // ✅ используем declare

  @BelongsTo(() => Recipe)
  declare recipe: Recipe;     // ✅ используем declare
}
