import React from 'react';
import { Link } from 'react-router-dom';

const AdCard = ({ annonce }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR').format(price);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div style={styles.card}>
      <Link to={`/annonce/${annonce._id}`} style={styles.link}>
        <div style={styles.imageContainer}>
          {annonce.images && annonce.images.length > 0 ? (
            <img 
              src={annonce.images[0]} 
              alt={annonce.titre} 
              style={styles.image}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x200?text=Image';
              }}
            />
          ) : (
            <div style={styles.placeholderImage}>📷</div>
          )}
          {annonce.estBooste && (
            <span style={styles.boostBadge}>🚀 Boostée</span>
          )}
        </div>
        
        <div style={styles.content}>
          <h3 style={styles.title}>{annonce.titre}</h3>
          <p style={styles.description}>
            {annonce.description?.substring(0, 80)}...
          </p>
          
          <div style={styles.price}>
            {formatPrice(annonce.prix)} {annonce.devise || 'FCFA'}
          </div>
          
          <div style={styles.footer}>
            <span style={styles.location}>
              📍 {annonce.ville} {annonce.quartier && `- ${annonce.quartier}`}
            </span>
            <span style={styles.date}>
              {formatDate(annonce.datePublication)}
            </span>
          </div>
          
          <div style={styles.meta}>
            <span style={styles.category}>{annonce.categorie}</span>
            <span style={styles.views}>👁 {annonce.vues || 0}</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  link: {
    textDecoration: 'none',
    color: 'inherit',
  },
  imageContainer: {
    position: 'relative',
    height: '200px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '3rem',
    backgroundColor: '#f3f4f6',
  },
  boostBadge: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: '#fbbf24',
    color: '#1a56db',
    padding: '0.25rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
  },
  content: {
    padding: '1rem',
  },
  title: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '0.5rem',
    margin: '0 0 0.5rem 0',
  },
  description: {
    fontSize: '0.9rem',
    color: '#6b7280',
    marginBottom: '0.75rem',
    margin: '0 0 0.75rem 0',
  },
  price: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#1a56db',
    marginBottom: '0.75rem',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem',
    color: '#6b7280',
    marginBottom: '0.5rem',
  },
  location: {
    flex: 1,
  },
  date: {
    marginLeft: 'auto',
  },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.8rem',
  },
  category: {
    backgroundColor: '#e5e7eb',
    padding: '0.25rem 0.5rem',
    borderRadius: '4px',
    color: '#4b5563',
  },
  views: {
    color: '#9ca3af',
  },
};

export default AdCard;
