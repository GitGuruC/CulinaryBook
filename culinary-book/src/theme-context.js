import React, { createContext, useState, useContext } from 'react';

// Создаем контекст для темы
const ThemeContext = createContext();

// Провайдер для темы
export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode((prevMode) => !prevMode);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Хук для использования темы
export const useTheme = () => useContext(ThemeContext);
