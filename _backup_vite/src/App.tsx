import React, { useEffect } from 'react';
import Navigation from './navigation/Navigation';
import { useStore } from './store/useStore';

// styles
import './styles/site.css';

const App: React.FC = () => {
  const { theme } = useStore();

  useEffect(() => {
    // Apply theme to body
    document.body.className = `theme-${theme}`;
  }, [theme]);

  return <Navigation />;
};

export default App;
