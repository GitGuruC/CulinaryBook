import React, { useState } from 'react';
import Login from '../Login';
import Header from '../Header';

const LoginPage = ({ setUserEmail }) => {


  return (
    <div>
        <Header />
        <Login setUserEmail={setUserEmail}/>
    </div>
  );
};

export default LoginPage;
