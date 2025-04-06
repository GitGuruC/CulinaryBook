import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../CSS/Edit.css'

const EditRecipe = ({userEmail}) => {

  const location = useLocation();
  const navigate = useNavigate();
  const recipe = location.state?.recipe; // Получаем данные рецепта из state

  const [title, setTitle] = useState(recipe.title);
  const [ingredients, setIngredients] = useState(recipe.ingredients);
  const [steps, setSteps] = useState(recipe.steps);
  const [category, setCategory] = useState(recipe.category);
  const [imageUrl, setImageUrl] = useState(recipe.imageUrl);

  const handleLogout = () => {
    navigate('/recipes');
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userEmail = localStorage.getItem('userEmail');
        // Обновляем данные рецепта
        await axios.put(`http://localhost:3000/recipe/${recipe.id}`, {
          title,
          ingredients,
          steps,
          category,
          imageUrl,
          userEmail,
        });
        alert('Рецепт обновлен!');
        navigate('/recipes'); // Переход на страницу рецептов
    } catch (error) {
      alert('Ошибка при обновлении рецепта');
    }
  };

  const handleDelete = async () => {
    const userEmail = localStorage.getItem('userEmail');
    try {
      
        await axios.delete(`http://localhost:3000/recipe/${recipe.id}`, {
          data: { userEmail },
        });
        alert('Рецепт удален!');
        navigate('/recipes'); // Переход на страницу рецептов
    } catch (error) {
      alert('Ошибка при удалении рецепта');
    }
  };

  return (
    <div>
        <header className="header">
      <h1 className="title">Кулинарная книга</h1>
      <div className="user">
        <div className="user-info">
          {userEmail ? <span>{userEmail}</span> : <span>Гость</span>}
        </div>
        <button onClick={handleLogout} className="logout">Выйти</button>
      </div>
    </header>
      <h2>Редактировать рецепт</h2>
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
          placeholder="Ингредиенты (через запятую)" 
          value={ingredients} 
          onChange={(e) => setIngredients(e.target.value)} 
          required 
        />
        <textarea 
          placeholder="Шаги приготовления (через точку)" 
          value={steps} 
          onChange={(e) => setSteps(e.target.value)} 
          required 
        />
        <input 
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
        <button type="submit">Обновить</button>
        <button onClick={handleDelete} style={{ marginTop: '10px' }}>Удалить рецепт</button>
      </form>
      
    </div>
  );
};

export default EditRecipe;
