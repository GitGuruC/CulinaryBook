import { Column, Model, Table } from 'sequelize-typescript';

@Table
export class Recipe extends Model {
  @Column
  title: string;

  @Column
  ingredients: string;  

  @Column
  steps: string;

  @Column
  category: string;

  @Column
  imageUrl: string;

  @Column
  userEmail: string; 
}
