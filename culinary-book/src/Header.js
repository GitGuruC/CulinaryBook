import React from 'react';
import PropTypes from 'prop-types';
import './CSS/Header.css';
import { useNavigate } from 'react-router-dom';


const Header = ({ userEmail }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate('/login');
  };
  
  return (
    <header className="header">
      <h1 className="title">Кулинарная книга</h1>
      <div className="user">
        <div className="user-info">
          {userEmail ? <span>{userEmail}</span> : <span>Гость</span>}
        </div>
        <button onClick={handleLogout} className="logout">Выйти</button>
      </div>
    </header>
    
  );
};

Header.propTypes = {
  userEmail: PropTypes.string,
};

export default Header;
