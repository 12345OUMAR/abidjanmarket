import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { annoncesService } from '../services/api';
import AdCard from '../components/AdCard';

const Dashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [annonces, setAnnonces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAd, setEditingAd] = useState(null);

  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    categorie: 'Immobilier',
    prix: '',
    ville: 'Abidjan',
    quartier: '',
    images: '',
    estBooste: false,
  });

  const categories = ['Immobilier', 'Véhicules', 'Emploi', 'Services', 'Électronique', 'Maison', 'Mode', 'Sport', 'Autre'];
  const villes = ['Abidjan', 'Yamoussoukro', 'Bouaké', 'San-Pédro', 'Korhogo', 'Daloa', 'Autre'];

  useEffect(() => {
    fetchAnnonces();
  }, []);

  const fetchAnnonces = async () => {
    try {
      const data = await annoncesService.getMesAnnonces();
      setAnnonces(data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const annonceData = {
      ...formData,
      images: formData.images.split(',').map(url => url.trim()).filter(url => url),
      prix: parseFloat(formData.prix),
    };

    try {
      if (editingAd) {
        await annoncesService.update(editingAd._id, annonceData);
      } else {
        await annoncesService.create(annonceData);
      }
      fetchAnnonces();
      setShowForm(false);
      setEditingAd(null);
      resetForm();
    } catch (error) {
      console.error('Erreur:', error);
      alert(error.response?.data?.message || 'Une erreur est survenue');
    }
  };

  const handleEdit = (annonce) => {
    setEditingAd(annonce);
    setFormData({
      titre: annonce.titre,
      description: annonce.description,
      categorie: annonce.categorie,
      prix: annonce.prix.toString(),
      ville: annonce.ville,
      quartier: annonce.quartier || '',
      images: annonce.images?.join(', ') || '',
      estBooste: annonce.estBooste || false,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) {
      try {
        await annoncesService.delete(id);
        fetchAnnonces();
      } catch (error) {
        console.error('Erreur:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      titre: '',
      description: '',
      categorie: 'Immobilier',
      prix: '',
      ville: 'Abidjan',
      quartier: '',
      images: '',
      estBooste: false,
    });
  };

  const stats = {
    total: annonces.length,
    actives: annonces.filter(a => a.statut === 'actif').length,
    enAttente: annonces.filter(a => a.statut === 'en_attente').length,
    vues: annonces.reduce((acc, a) => acc + (a.vues || 0), 0),
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>{t('dashboard.welcome')}, {user?.prenom || user?.nom}!</h1>
        <p style={styles.subscription}>
          Abonnement: <strong>{t(`subscriptions.${user?.abonnement}`)}</strong>
        </p>
      </div>

      {/* Stats */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{stats.total}</div>
          <div style={styles.statLabel}>{t('dashboard.myAds')}</div>
        </div>
        <div style={styles.statCard}>
          <div style={{...styles.statValue, color: '#10b981'}}>{stats.actives}</div>
          <div style={styles.statLabel}>{t('dashboard.active')}</div>
        </div>
        <div style={styles.statCard}>
          <div style={{...styles.statValue, color: '#f59e0b'}}>{stats.enAttente}</div>
          <div style={styles.statLabel}>{t('dashboard.pending')}</div>
        </div>
        <div style={styles.statCard}>
          <div style={{...styles.statValue, color: '#8b5cf6'}}>{stats.vues}</div>
          <div style={styles.statLabel}>{t('dashboard.views')}</div>
        </div>
      </div>

      {/* Action Button */}
      <div style={styles.actions}>
        <button 
          onClick={() => { setShowForm(!showForm); setEditingAd(null); resetForm(); }}
          style={styles.primaryBtn}
        >
          {showForm ? 'Annuler' : t('dashboard.postNew')}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div style={styles.formCard}>
          <h2>{editingAd ? t('adForm.editTitle') : t('adForm.title')}</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>{t('adForm.titre')}</label>
              <input
                type="text"
                value={formData.titre}
                onChange={(e) => setFormData({ ...formData, titre: e.target.value })}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>{t('adForm.description')}</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                style={{...styles.input, minHeight: '100px'}}
                required
              />
            </div>

            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>{t('adForm.categorie')}</label>
                <select
                  value={formData.categorie}
                  onChange={(e) => setFormData({ ...formData, categorie: e.target.value })}
                  style={styles.input}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{t(`categories.${cat}`)}</option>
                  ))}
                </select>
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>{t('adForm.prix')}</label>
                <input
                  type="number"
                  value={formData.prix}
                  onChange={(e) => setFormData({ ...formData, prix: e.target.value })}
                  style={styles.input}
                  required
                />
              </div>
            </div>

            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>{t('adForm.ville')}</label>
                <select
                  value={formData.ville}
                  onChange={(e) => setFormData({ ...formData, ville: e.target.value })}
                  style={styles.input}
                >
                  {villes.map(v => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>{t('adForm.quartier')}</label>
                <input
                  type="text"
                  value={formData.quartier}
                  onChange={(e) => setFormData({ ...formData, quartier: e.target.value })}
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>{t('adForm.images')}</label>
              <input
                type="text"
                value={formData.images}
                onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                style={styles.input}
                placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
              />
            </div>

            {user?.abonnement === 'boost' && (
              <div style={styles.checkboxGroup}>
                <input
                  type="checkbox"
                  id="estBooste"
                  checked={formData.estBooste}
                  onChange={(e) => setFormData({ ...formData, estBooste: e.target.checked })}
                />
                <label htmlFor="estBooste">Boostée (visible en premier)</label>
              </div>
            )}

            <button type="submit" style={styles.submitBtn}>
              {editingAd ? t('adForm.update') : t('adForm.submit')}
            </button>
          </form>
        </div>
      )}

      {/* Annonces List */}
      <div style={styles.section}>
        <h2>{t('dashboard.myAds')}</h2>
        {loading ? (
          <p>{t('common.loading')}</p>
        ) : annonces.length > 0 ? (
          <div style={styles.grid}>
            {annonces.map((annonce) => (
              <div key={annonce._id} style={styles.adCardWrapper}>
                <AdCard annonce={annonce} />
                <div style={styles.adActions}>
                  <button 
                    onClick={() => handleEdit(annonce)}
                    style={styles.editBtn}
                  >
                    {t('common.edit')}
                  </button>
                  <button 
                    onClick={() => handleDelete(annonce._id)}
                    style={styles.deleteBtn}
                  >
                    {t('common.delete')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={styles.empty}>Aucune annonce. Créez votre première annonce!</p>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
  header: {
    marginBottom: '2rem',
  },
  subscription: {
    fontSize: '1.1rem',
    color: '#6b7280',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem',
  },
  statCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  statValue: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#1a56db',
  },
  statLabel: {
    color: '#6b7280',
    fontSize: '0.9rem',
    marginTop: '0.5rem',
  },
  actions: {
    marginBottom: '2rem',
  },
  primaryBtn: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#1a56db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  formCard: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontWeight: '500',
    color: '#374151',
  },
  input: {
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    fontSize: '1rem',
  },
  checkboxGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  submitBtn: {
    padding: '0.75rem',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '1rem',
  },
  section: {
    marginTop: '2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '1.5rem',
  },
  adCardWrapper: {
    position: 'relative',
  },
  adActions: {
    display: 'flex',
    gap: '0.5rem',
    marginTop: '0.5rem',
  },
  editBtn: {
    flex: 1,
    padding: '0.5rem',
    backgroundColor: '#fbbf24',
    color: '#1a56db',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600',
  },
  deleteBtn: {
    flex: 1,
    padding: '0.5rem',
    backgroundColor: '#dc2626',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600',
  },
  empty: {
    color: '#6b7280',
    fontStyle: 'italic',
    padding: '2rem',
    textAlign: 'center',
    backgroundColor: '#f9fafb',
    borderRadius: '8px',
  },
};

export default Dashboard;
