import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const { user, isAuthenticated, logout, isAdmin, isAnnonceur } = useAuth();
  const { t, lang, changeLang } = useLanguage();

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>
          🇨🇮 Ivoire Annonces
        </Link>
        
        <div style={styles.menu}>
          <Link to="/" style={styles.link}>{t('nav.home')}</Link>
          <Link to="/annonces" style={styles.link}>{t('nav.annonces')}</Link>
          
          {isAuthenticated && isAnnonceur && (
            <Link to="/dashboard" style={styles.link}>{t('nav.dashboard')}</Link>
          )}
          
          {isAuthenticated && isAdmin && (
            <Link to="/admin" style={styles.link}>{t('nav.admin')}</Link>
          )}
        </div>

        <div style={styles.right}>
          <button 
            onClick={() => changeLang(lang === 'fr' ? 'en' : 'fr')}
            style={styles.langButton}
          >
            {lang === 'fr' ? '🇫🇷 FR' : '🇬🇧 EN'}
          </button>

          {isAuthenticated ? (
            <>
              <span style={styles.userWelcome}>
                👋 {user?.prenom || user?.nom}
              </span>
              <button onClick={logout} style={styles.logoutBtn}>
                {t('nav.logout')}
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.loginBtn}>
                {t('nav.login')}
              </Link>
              <Link to="/register" style={styles.registerBtn}>
                {t('nav.register')}
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: '#1a56db',
    padding: '1rem 0',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white',
    textDecoration: 'none',
  },
  menu: {
    display: 'flex',
    gap: '1.5rem',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '0.95rem',
    transition: 'opacity 0.2s',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  langButton: {
    padding: '0.5rem 1rem',
    border: '1px solid white',
    borderRadius: '4px',
    background: 'transparent',
    color: 'white',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  userWelcome: {
    color: 'white',
    fontSize: '0.9rem',
  },
  logoutBtn: {
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '4px',
    background: '#dc2626',
    color: 'white',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  loginBtn: {
    padding: '0.5rem 1rem',
    border: '1px solid white',
    borderRadius: '4px',
    background: 'transparent',
    color: 'white',
    textDecoration: 'none',
    fontSize: '0.9rem',
  },
  registerBtn: {
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '4px',
    background: '#fbbf24',
    color: '#1a56db',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '0.9rem',
  },
};

export default Navbar;
