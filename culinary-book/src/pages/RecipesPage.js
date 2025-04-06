import React, { useState } from 'react';
import Recipes from '../Recipes';  
import Header from '../Header';

const RegisterPage = ({userEmail}) => {


  return (
    <div>
        <Header userEmail={userEmail}/>
        <Recipes userEmail={userEmail}/>
    </div>
  );
};

export default RegisterPage;
