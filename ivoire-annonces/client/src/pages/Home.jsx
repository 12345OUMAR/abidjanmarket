import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { annoncesService } from '../services/api';
import AdCard from '../components/AdCard';

const Home = () => {
  const { t } = useLanguage();
  const [boostedAds, setBoostedAds] = useState([]);
  const [premiumAds, setPremiumAds] = useState([]);
  const [gratuitAds, setGratuitAds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [boosted, premium, gratuit] = await Promise.all([
          annoncesService.getBoosted(),
          annoncesService.getPremium(),
          annoncesService.getGratuit(),
        ]);
        setBoostedAds(boosted);
        setPremiumAds(premium);
        setGratuitAds(gratuit);
      } catch (error) {
        console.error('Erreur lors du chargement:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const Section = ({ title, ads }) => (
    <div style={styles.section}>
      <h2 style={styles.sectionTitle}>{title}</h2>
      {ads.length > 0 ? (
        <div style={styles.grid}>
          {ads.map((annonce) => (
            <AdCard key={annonce._id} annonce={annonce} />
          ))}
        </div>
      ) : (
        <p style={styles.empty}>Aucune annonce disponible</p>
      )}
    </div>
  );

  if (loading) {
    return (
      <div style={styles.loading}>
        <div style={styles.spinner}></div>
        <p>{t('common.loading')}</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>{t('home.title')}</h1>
        <p style={styles.heroSubtitle}>{t('home.subtitle')}</p>
      </div>

      {/* Boosted Ads */}
      <Section title={t('home.boostedTitle')} ads={boostedAds} />

      {/* Premium Ads */}
      <Section title={t('home.premiumTitle')} ads={premiumAds} />

      {/* Free Ads */}
      <Section title={t('home.gratuitTitle')} ads={gratuitAds} />
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
  hero: {
    backgroundColor: 'linear-gradient(135deg, #1a56db 0%, #3b82f6 100%)',
    background: 'linear-gradient(135deg, #1a56db 0%, #3b82f6 100%)',
    color: 'white',
    padding: '3rem 2rem',
    borderRadius: '12px',
    textAlign: 'center',
    marginBottom: '3rem',
  },
  heroTitle: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    margin: '0 0 1rem 0',
  },
  heroSubtitle: {
    fontSize: '1.2rem',
    opacity: 0.9,
    margin: 0,
  },
  section: {
    marginBottom: '3rem',
  },
  sectionTitle: {
    fontSize: '1.75rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '1.5rem',
    paddingBottom: '0.5rem',
    borderBottom: '3px solid #1a56db',
    display: 'inline-block',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '1.5rem',
  },
  empty: {
    color: '#6b7280',
    fontStyle: 'italic',
    padding: '2rem',
    textAlign: 'center',
    backgroundColor: '#f9fafb',
    borderRadius: '8px',
  },
  loading: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px',
    gap: '1rem',
  },
  spinner: {
    border: '4px solid #f3f4f6',
    borderTop: '4px solid #1a56db',
    borderRadius: '50%',
    width: '50px',
    height: '50px',
    animation: 'spin 1s linear infinite',
  },
};

export default Home;
