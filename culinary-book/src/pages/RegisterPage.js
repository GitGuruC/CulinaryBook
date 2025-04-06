import React, { useState } from 'react';
import Register from '../Register';  
import Header from '../Header';

const RegisterPage = ({setUserEmail}) => {


  return (
    <div>
        <Header />
        <Register setUserEmail={setUserEmail}/>
    </div>
  );
};

export default RegisterPage;
