import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { getUserLogged, putAccessToken } from './utils/network-data';
import ThemeContext from './contexts/ThemeContext';
import LocaleContext from './contexts/LocaleContext';
import Navigation from './components/Navigation';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import AddPage from './pages/AddPage';
import DetailPage from './pages/DetailPage';
import ArchivesPage from './pages/ArchivesPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  const [authedUser, setAuthedUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [locale, setLocale] = useState(() => localStorage.getItem('locale') || 'id');

  useEffect(() => {
    async function fetchUser() {
      const { data } = await getUserLogged();
      setAuthedUser(data);
      setInitializing(false);
    }
    fetchUser();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const newTheme = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      return newTheme;
    });
  };

  const toggleLocale = () => {
    setLocale((prev) => {
      const newLocale = prev === 'id' ? 'en' : 'id';
      localStorage.setItem('locale', newLocale);
      return newLocale;
    });
  };

  const onLoginSuccess = async ({ accessToken }) => {
    putAccessToken(accessToken);
    const { data } = await getUserLogged();
    setAuthedUser(data);
  };

  const onLogout = () => {
    setAuthedUser(null);
    putAccessToken('');
  };

  if (initializing) return null;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <LocaleContext.Provider value={{ locale, toggleLocale }}>
        <div className="app-container">
          <header>
            <h1>{locale === 'id' ? 'Notes' : 'Notes'}</h1>
            {authedUser && <Navigation />}
            <div className="header-actions">
              <button className="toggle-locale" onClick={toggleLocale}>
                <span className="material-icons">g_translate</span>
              </button>
              <button className="toggle-theme" onClick={toggleTheme}>
                <span className="material-icons">{theme === 'dark' ? 'dark_mode' : 'light_mode'}</span>
              </button>
              {authedUser && (
                <button className="button-logout" onClick={onLogout}>
                  <span className="material-icons">logout</span>
                  <span className="user-name">{authedUser.name}</span>
                </button>
              )}
            </div>
          </header>
          <main>
            <Routes>
              {authedUser === null ? (
                <>
                  <Route path="/*" element={<LoginPage loginSuccess={onLoginSuccess} />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </>
              ) : (
                <>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/archives" element={<ArchivesPage />} />
                  <Route path="/notes/new" element={<AddPage />} />
                  <Route path="/notes/:id" element={<DetailPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </>
              )}
            </Routes>
          </main>
        </div>
      </LocaleContext.Provider>
    </ThemeContext.Provider>
  );
}

export default App;