import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';  
import RecipesPage from './pages/RecipesPage' 
import RegisterPage from './pages/RegisterPage';
import AddRecipeMain from './pages/AddRecipeMain'
import EditRecipe from './components/EditRecipe';
import FavoritePage from './pages/FavoritePage';
import Favorite from './components/Favorites';


const App = () => {
  const [userEmail, setUserEmail] = useState(null);
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate replace to="/register" />} />
          <Route path="/register" element={<RegisterPage setUserEmail={setUserEmail} />} />
          <Route path="/login" element={<LoginPage setUserEmail={setUserEmail} />} />
          <Route path="/recipes" element={<RecipesPage userEmail={userEmail} />} />
          <Route path="/add-recipe" element={<AddRecipeMain userEmail={userEmail}/>} />
          <Route path="/edit-recipe" element={<EditRecipe userEmail={userEmail}/>} />
          <Route path="/favorites/:email" element={<Favorite userEmail={userEmail}/>} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
