import React, { useState } from 'react';
import Header from '../Header';
import Favorite from '../components/Favorites';

const FavoritePage = ({ userEmail }) => {


  return (
    <div>
        <Header userEmail={userEmail}/>
        <Favorite setUserEmail={userEmail}/>
    </div>
  );
};

export default FavoritePage;
