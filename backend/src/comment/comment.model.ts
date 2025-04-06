// src/comment/comment.model.ts
import { Column, Model, Table, ForeignKey, DataType } from 'sequelize-typescript';

@Table
export class Comment extends Model {
  @Column
  userId: number; 

  @Column
  recipeId: number; 

  @Column
  text: string;  

  @Column
  rating: number; 

  @Column
  userEmail: string; 
}
