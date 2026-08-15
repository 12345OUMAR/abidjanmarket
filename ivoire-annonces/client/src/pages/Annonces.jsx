import React from 'react';
import { useParams } from 'react-router-dom';

const Annonces = () => {
  const { id } = useParams();

  return (
    <div style={styles.container}>
      <h1>Toutes les annonces</h1>
      <p>Liste complète des annonces disponibles en Côte d'Ivoire.</p>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
};

export default Annonces;
