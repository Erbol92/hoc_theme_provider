import { useEffect, useState } from 'react'
import './App.css'
import { ThemedButton } from './components/Theme/ThemedButton';
import { WithTheme } from './components/Hoc/WithTheme/WithTheme';



function App() {
  const ButtonWithTheme = WithTheme(ThemedButton);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

  useEffect(() => {
    document.body.style.backgroundColor = theme === 'dark' ? '#222' : '#f0f0f0';
    document.body.style.color = theme === 'dark' ? '#fff' : '#000';

    return () => {
      document.body.style.backgroundColor = '';
      document.body.style.color = '';
    };
  }, [theme]);
  return (
    <>
      <button onClick={toggleTheme}>Переключить тему</button>
      <ButtonWithTheme label={theme} theme={theme} />
    </>
  )
}

export default App
