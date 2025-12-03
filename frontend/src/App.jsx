import { useState, useEffect } from 'react';
import Splash from './components/Splash';
import MemberGrid from './components/MemberGrid';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : 'light';
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  if (showSplash) {
    return <Splash darkMode={darkMode} />;
  }

  return (
    <div className="app">
      <header>
        <div className="header-content">
          <div className="header-logo">
            <svg width="32" height="32" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path fill="#4285F4" d="M12 8h8v8h-8z"/>
              <path fill="#EA4335" d="M28 8h8v8h-8z"/>
              <path fill="#FBBC04" d="M12 24h8v8h-8z"/>
              <path fill="#34A853" d="M28 24h8v8h-8z"/>
              <circle cx="24" cy="24" r="6" fill="none" stroke="#5f6368" stroke-width="1.5"/>
            </svg>
          </div>
          <div className="header-text">
            <h1>Google Developer Groups</h1>
            <p>Organizers</p>
          </div>
        </div>
        <button onClick={() => setDarkMode(!darkMode)} className="theme-toggle">
          {darkMode ? '☀️' : '🌙'}
        </button>
      </header>
      <MemberGrid />
    </div>
  );
}

export default App;
