import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './CSS/Recipes.css'
const Recipes = ({ userEmail }) => {
  const [recipes, setRecipes] = useState([]);
  const [filter, setFilter] = useState('');
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [allComments, setAllComments] = useState({});
  const [editingComment, setEditingComment] = useState(null);  
  const [newCommentText, setNewCommentText] = useState('');
  const [newCommentRating, setNewCommentRating] = useState('');
  const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem('favorites')) || []);  
 

  const handleAddRecipe = () => {
    navigate('/add-recipe');
  };

  const handleEditRecipe = (recipe) => {
    const currentUserEmail = localStorage.getItem('userEmail');
    if (recipe.userEmail === currentUserEmail) {
      navigate('/edit-recipe', { state: { recipe } });
    } else {
      alert('Вы не можете редактировать этот рецепт');
    }
  };

  // Загружаем рецепты с фильтрацией и поиском
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await axios.get('http://localhost:3000/recipe/all', {
          params: { filter, search }
        });
        setRecipes(response.data);
      } catch (error) {
        console.error('Ошибка при получении рецептов:', error);
      }
    };

    fetchRecipes();
  }, [filter, search]);

  // Загружаем комментарии для рецептов
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const comments = {};
        for (let recipe of recipes) {
          const response = await axios.get(`http://localhost:3000/comment/recipe/${recipe.id}`);
          comments[recipe.id] = response.data;
        }
        setAllComments(comments);
      } catch (error) {
        console.error('Ошибка при получении комментариев:', error);
      }
    };

    if (recipes.length > 0) {
      fetchComments();
    }
  }, [recipes]);

  const handleAddComment = async (recipeId) => {
    const text = prompt('Введите комментарий:');
    const rating = prompt('Оцените рецепт от 1 до 5:');
    const currentUserEmail = localStorage.getItem('userEmail');

    if (!text || !rating || !currentUserEmail) {
      alert("Не все поля заполнены.");
      return;
    }

    try {
      await axios.post('http://localhost:3000/comment/add', {
        recipeId,
        userEmail: currentUserEmail,
        text,
        rating: parseInt(rating),
      });

      // Обновление комментариев после добавления
      setAllComments((prevComments) => {
        const updatedComments = { ...prevComments };
        updatedComments[recipeId] = [
          ...(updatedComments[recipeId] || []),
          { userEmail: currentUserEmail, text, rating, createdAt: new Date() }
        ];
        return updatedComments;
      });
    } catch (error) {
      console.error('Ошибка при добавлении комментария:', error);
      alert('Не удалось добавить комментарий');
    }
  };

  const handleEditComment = (recipeId, comment) => {
    setEditingComment(comment);
    setNewCommentText(comment.text);
    setNewCommentRating(comment.rating);
  };

  const handleSaveCommentEdit = async (commentId, recipeId) => {
    try {
      await axios.put(`http://localhost:3000/comment/${commentId}`, {
        text: newCommentText,
        rating: newCommentRating,
      });

      // Обновление комментариев после редактирования
      setAllComments((prevComments) => {
        const updatedComments = { ...prevComments };
        updatedComments[recipeId] = updatedComments[recipeId].map(comment =>
          comment.id === commentId ? { ...comment, text: newCommentText, rating: newCommentRating } : comment
        );
        return updatedComments;
      });

      setEditingComment(null);
      setNewCommentText('');
      setNewCommentRating('');
      alert('Комментарий обновлен!');
    } catch (error) {
      console.error('Ошибка при обновлении комментария:', error);
      alert('Не удалось обновить комментарий');
    }
  };

  const handleDeleteComment = (recipeId, commentId) => {
    axios.delete(`http://localhost:3000/comment/${commentId}`, {
      data: { userEmail: localStorage.getItem('userEmail') }
    })
      .then(() => {
        setAllComments((prevComments) => {
          const updatedComments = { ...prevComments };
          updatedComments[recipeId] = updatedComments[recipeId].filter(comment => comment.id !== commentId);
          return updatedComments;
        });
        alert('Комментарий удален!');
      })
      .catch(() => alert('Ошибка при удалении комментария'));
  };
  
  const handleAddToFavorites = async (recipeId) => {
    const currentUserEmail = localStorage.getItem('userEmail');
    if (!currentUserEmail) {
      alert("Вы не авторизованы!");
      return;
    }
  
    try {
      const favorite = { userEmail: currentUserEmail, recipeId };
      const response = await axios.post('http://localhost:3000/favorite/add', favorite);
      alert("Рецепт добавлен в избранное!");
    } catch (error) {
      console.error("Ошибка при добавлении рецепта в избранное:", error);
      alert("Ошибка при добавлении в избранное");
    }
  };
  
  const handleGoToFavorites = () => {
    navigate(`/favorites/${localStorage.getItem('userEmail')}`);
  };

  return (
    <div>
      <h2>Список рецептов</h2>
      <div className="search">
      {/* Фильтрация по категории */}
      <select onChange={(e) => setFilter(e.target.value)} value={filter}>
        <option value="">Все категории</option>
        <option value="Выпечка">Выпечка</option>
        <option value="Мясо">Мясо</option>
        <option value="Десерты">Десерты</option>
        <option value="Напитки">Напитки</option>
      </select>

      {/* Поиск по названию или ингредиентам */}
      <input
        type="text"
        placeholder="Поиск по названию"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      </div>
      <div className="button-group">
        <button onClick={handleAddRecipe} style={{ marginLeft: '10px' }}>Добавить рецепт</button>
        <button onClick={handleGoToFavorites} style={{ marginLeft: '10px' }}>Перейти в избранное</button> 

      </div>
      <ul>
        {recipes.length > 0 ? (
          recipes.map(recipe => (
            <li key={recipe.id} style={{ marginBottom: '20px', border: '1px solid #ddd', padding: '10px' }}>
              <h3>{recipe.title}</h3>
              <p><strong>Категория:</strong> {recipe.category}</p>
              <p><strong>Ингредиенты:</strong> {recipe.ingredients}</p>
              <p><strong>Шаги:</strong> {recipe.steps}</p>
              {recipe.imageUrl && (
                <img
                  src={recipe.imageUrl}
                  alt={recipe.title}
                  style={{ width: '100%', maxWidth: '300px', height: 'auto', borderRadius: '8px' }}
                />
              )}
              <p><strong>Автор:</strong> {recipe.userEmail}</p>
              <button onClick={() => handleAddToFavorites(recipe.id)} >Добавить в избранное</button>
              {recipe.userEmail === localStorage.getItem('userEmail') && (
                <div>
                  <button onClick={() => handleEditRecipe(recipe)}>Редактировать</button>
                </div>
              )}

           

              <div>
                <h4>Комментарии</h4>
                {allComments[recipe.id] ? (
                  allComments[recipe.id].map((comment, index) => (
                    <div key={index}>
                      <p><strong>{comment.userEmail}:</strong> {comment.text}</p>
                      <p><strong>Рейтинг:</strong> {comment.rating}</p>
                      {comment.userEmail === userEmail && (
                        <div>
                          <button onClick={() => handleEditComment(recipe.id, comment)}>Редактировать</button>
                          <button onClick={() => handleDeleteComment(recipe.id, comment.id)}>Удалить</button>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p>Нет комментариев</p>
                )}
              </div>

              {/* Форма для редактирования комментария */}
              {editingComment && editingComment.recipeId === recipe.id && (
                <div>
                  <h4>Редактировать комментарий</h4>
                  <textarea
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    placeholder="Редактируйте комментарий"
                  />
                  <input
                    type="number"
                    value={newCommentRating}
                    onChange={(e) => setNewCommentRating(e.target.value)}
                    min="1"
                    max="5"
                    placeholder="Оценка от 1 до 5"
                  />
                  <button onClick={() => handleSaveCommentEdit(editingComment.id, recipe.id)}>Сохранить</button>
                </div>
              )}

              <button onClick={() => handleAddComment(recipe.id)}>Добавить комментарий</button>
            </li>
          ))
        ) : (
          <p>Рецепты не найдены</p>
        )}
      </ul>

    <footer> 
      <div className="footer-content">
        <p>&copy; 2025 Мой Кулинарный Сайт. Все права защищены.</p>
        <div className="social-links">
          <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Twitter</a>
        </div>
      </div>
    </footer>

    </div>
  );
};

export default Recipes;
