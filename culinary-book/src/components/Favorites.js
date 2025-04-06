import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../CSS/Favorite.css';
import { useNavigate } from 'react-router-dom';
const Favorite = ({ userEmail }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate('/recipes');
  };
  const [favorites, setFavorites] = useState([]);

  const fetchFavorites = async () => {
    try {
      const response = await axios.get(`http://localhost:3000/favorite/user/${userEmail}`);
      setFavorites(response.data);
    } catch (error) {
      console.error('Ошибка при получении избранных рецептов:', error);
    }
  };

  useEffect(() => {
    if (userEmail) {
      fetchFavorites();
    }
  }, [userEmail]);

  const handleRemove = async (recipeId) => {
    try {
      await axios.delete(`http://localhost:3000/favorite/remove/${userEmail}/${recipeId}`);
      fetchFavorites(); // обновим список
    } catch (error) {
      console.error('Ошибка при удалении из избранного:', error);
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
      <div className="mainText">
        <h1>Избранные рецепты {userEmail}</h1>
        <button onClick={handleLogout} className="logout">Назад</button>
      </div>
      {favorites.length > 0 ? (
        <ul>
          {favorites.map((recipe) => (
            <li key={recipe.id}>
              <h3>{recipe.title}</h3>
              <p><strong>Категория:</strong> {recipe.category}</p>
              <p><strong>Ингредиенты:</strong> {recipe.ingredients}</p>
              <p><strong>Шаги:</strong> {recipe.steps}</p>
              <p><strong>Автор:</strong> {recipe.userEmail}</p> {/* Автор рецепта */}
              <img src={recipe.imageUrl} alt={recipe.title} width={100} />
              <button onClick={() => handleRemove(recipe.id)}>Удалить из избранного</button>
            </li>
          ))}
        </ul>
      ) : (
        <p>У вас нет избранных рецептов.</p>
      )}
    </div>
  );
};

export default Favorite;
