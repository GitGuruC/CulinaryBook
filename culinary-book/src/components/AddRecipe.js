import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../CSS/AddRecipe.css'

const AddRecipe = ({ userEmail }) => {
  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [steps, setSteps] = useState('');
  const [category, setCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userEmail = localStorage.getItem('userEmail');
      // Отправляем данные, включая userEmail
      await axios.post('http://localhost:3000/recipe/create', {
        title,
        ingredients,
        steps,
        category,
        imageUrl,
        userEmail,
      })
      .then(response => {
        console.log('Recipe added successfully:', response.data);
      });
      
      alert('Рецепт добавлен!');
      navigate('/recipes'); // Переход на страницу с рецептами
    } catch (error) {
      alert('Ошибка при добавлении рецепта');
    }
  };

  const handleBack = () => {
    navigate('/recipes'); // Переход назад на страницу рецептов
  };

  return (
    <div>
      <h2>Добавить рецепт</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Название" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
        />
        <input 
          type="text" 
          placeholder="Ингредиенты(через запятую)" 
          value={ingredients} 
          onChange={(e) => setIngredients(e.target.value)} 
          required 
        />
        <textarea 
          className="steps"
          placeholder="Шаги приготовления" 
          value={steps} 
          onChange={(e) => setSteps(e.target.value)} 
          required 
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Выберите категорию</option>
          <option value="Выпечка">Выпечка</option>
          <option value="Мясо">Мясо</option>
          <option value="Десерты">Десерты</option>
          <option value="Напитки">Напитки</option>
        </select>
        <input 
          className='displayNa0'
          type="text" 
          placeholder="Категория" 
          value={category} 
          onChange={(e) => setCategory(e.target.value)} 
          required 
        />
        <input 
          type="text" 
          placeholder="Ссылка на фото" 
          value={imageUrl} 
          onChange={(e) => setImageUrl(e.target.value)} 
        />
        <button type="submit">Добавить</button>
      </form>
      <div className="button-group">
    <button onClick={handleBack}>
      Назад
    </button>
  </div>
    </div>
  );
};

export default AddRecipe;
