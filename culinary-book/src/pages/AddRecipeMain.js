import React, { useState } from 'react';
import Header from '../Header';
import AddRecipe from '../components/AddRecipe';

const AddRecipeMain = ({ userEmail }) => {


  return (
    <div>
        <Header userEmail={userEmail}/>
        <AddRecipe setUserEmail={userEmail}/>
    </div>
  );
};

export default AddRecipeMain;
