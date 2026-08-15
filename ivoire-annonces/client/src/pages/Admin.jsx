import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { adminService } from '../services/api';

const Admin = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [annonces, setAnnonces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsData, usersData, annoncesData] = await Promise.all([
        adminService.getStats(),
        adminService.getUsers(),
        adminService.getAnnonces(),
      ]);
      setStats(statsData);
      setUsers(usersData);
      setAnnonces(annoncesData);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleValidateAnnonce = async (id, statut) => {
    try {
      await adminService.validateAnnonce(id, statut);
      fetchData();
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleUpdateUserRole = async (id, role) => {
    try {
      await adminService.updateUserRole(id, role);
      fetchData();
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleUpdateUserAbonnement = async (id, abonnement) => {
    try {
      await adminService.updateUserAbonnement(id, abonnement);
      fetchData();
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleToggleUserActive = async (id, estActif) => {
    try {
      await adminService.toggleUserActive(id, estActif);
      fetchData();
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      try {
        await adminService.deleteUser(id);
        fetchData();
      } catch (error) {
        console.error('Erreur:', error);
      }
    }
  };

  const handleDeleteAnnonce = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) {
      try {
        await adminService.deleteAnnonce(id);
        fetchData();
      } catch (error) {
        console.error('Erreur:', error);
      }
    }
  };

  if (loading) {
    return <div style={styles.loading}>{t('common.loading')}</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>{t('admin.title')}</h1>

      {/* Tabs */}
      <div style={styles.tabs}>
        <button
          onClick={() => setActiveTab('stats')}
          style={{...styles.tab, ...(activeTab === 'stats' ? styles.activeTab : {})}}
        >
          📊 {t('admin.stats')}
        </button>
        <button
          onClick={() => setActiveTab('users')}
          style={{...styles.tab, ...(activeTab === 'users' ? styles.activeTab : {})}}
        >
          👥 {t('admin.users')}
        </button>
        <button
          onClick={() => setActiveTab('ads')}
          style={{...styles.tab, ...(activeTab === 'ads' ? styles.activeTab : {})}}
        >
          📋 {t('admin.ads')}
        </button>
      </div>

      {/* Stats Tab */}
      {activeTab === 'stats' && stats && (
        <div>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{stats.totalUsers}</div>
              <div style={styles.statLabel}>{t('admin.totalUsers')}</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{stats.totalAnnonces}</div>
              <div style={styles.statLabel}>{t('admin.totalAds')}</div>
            </div>
            <div style={styles.statCard}>
              <div style={{...styles.statValue, color: '#10b981'}}>{stats.annoncesActives}</div>
              <div style={styles.statLabel}>{t('admin.activeAds')}</div>
            </div>
            <div style={styles.statCard}>
              <div style={{...styles.statValue, color: '#f59e0b'}}>{stats.annoncesEnAttente}</div>
              <div style={styles.statLabel}>{t('admin.pendingAds')}</div>
            </div>
          </div>

          <div style={styles.chartSection}>
            <h3>Utilisateurs par rôle</h3>
            <div style={styles.chartData}>
              {stats.usersParRole?.map((item) => (
                <div key={item._id} style={styles.chartItem}>
                  <span>{item._id}</span>
                  <span style={styles.chartCount}>{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.chartSection}>
            <h3>Annonces par catégorie</h3>
            <div style={styles.chartData}>
              {stats.annoncesParCategorie?.map((item) => (
                <div key={item._id} style={styles.chartItem}>
                  <span>{item._id}</span>
                  <span style={styles.chartCount}>{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Nom</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Ville</th>
                <th style={styles.th}>Rôle</th>
                <th style={styles.th}>Abonnement</th>
                <th style={styles.th}>Statut</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td style={styles.td}>{user.nom} {user.prenom}</td>
                  <td style={styles.td}>{user.email}</td>
                  <td style={styles.td}>{user.ville}</td>
                  <td style={styles.td}>
                    <select
                      value={user.role}
                      onChange={(e) => handleUpdateUserRole(user._id, e.target.value)}
                      style={styles.select}
                    >
                      <option value="user">User</option>
                      <option value="annonceur">Annonceur</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td style={styles.td}>
                    <select
                      value={user.abonnement}
                      onChange={(e) => handleUpdateUserAbonnement(user._id, e.target.value)}
                      style={styles.select}
                    >
                      <option value="gratuit">Gratuit</option>
                      <option value="premium">Premium</option>
                      <option value="boost">Boost</option>
                    </select>
                  </td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.statusBadge,
                      backgroundColor: user.estActif ? '#10b981' : '#dc2626'
                    }}>
                      {user.estActif ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <button
                      onClick={() => handleToggleUserActive(user._id, !user.estActif)}
                      style={styles.actionBtn}
                    >
                      {user.estActif ? 'Désactiver' : 'Activer'}
                    </button>
                    <button
                      onClick={() => handleDeleteUser(user._id)}
                      style={{...styles.actionBtn, backgroundColor: '#dc2626'}}
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Ads Tab */}
      {activeTab === 'ads' && (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Titre</th>
                <th style={styles.th}>Annonceur</th>
                <th style={styles.th}>Prix</th>
                <th style={styles.th}>Ville</th>
                <th style={styles.th}>Statut</th>
                <th style={styles.th}>Boostée</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {annonces.map((annonce) => (
                <tr key={annonce._id}>
                  <td style={styles.td}>{annonce.titre}</td>
                  <td style={styles.td}>
                    {annonce.annonceur?.nom} {annonce.annonceur?.prenom}
                  </td>
                  <td style={styles.td}>{annonce.prix} FCFA</td>
                  <td style={styles.td}>{annonce.ville}</td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.statusBadge,
                      backgroundColor: annonce.statut === 'actif' ? '#10b981' : 
                                     annonce.statut === 'en_attente' ? '#f59e0b' : '#dc2626'
                    }}>
                      {annonce.statut}
                    </span>
                  </td>
                  <td style={styles.td}>
                    {annonce.estBooste ? '🚀 Oui' : 'Non'}
                  </td>
                  <td style={styles.td}>
                    {annonce.statut === 'en_attente' && (
                      <>
                        <button
                          onClick={() => handleValidateAnnonce(annonce._id, 'actif')}
                          style={{...styles.actionBtn, backgroundColor: '#10b981'}}
                        >
                          Valider
                        </button>
                        <button
                          onClick={() => handleValidateAnnonce(annonce._id, 'rejete')}
                          style={{...styles.actionBtn, backgroundColor: '#dc2626'}}
                        >
                          Rejeter
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleDeleteAnnonce(annonce._id)}
                      style={{...styles.actionBtn, backgroundColor: '#dc2626'}}
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '2rem',
    color: '#1f2937',
  },
  tabs: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
  },
  tab: {
    padding: '0.75rem 1.5rem',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    background: 'white',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'all 0.2s',
  },
  activeTab: {
    backgroundColor: '#1a56db',
    color: 'white',
    borderColor: '#1a56db',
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
  chartSection: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    marginBottom: '1rem',
  },
  chartData: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
    marginTop: '1rem',
  },
  chartItem: {
    display: 'flex',
    justifyContent: 'space-between',
    minWidth: '200px',
    padding: '0.5rem 1rem',
    backgroundColor: '#f9fafb',
    borderRadius: '4px',
  },
  chartCount: {
    fontWeight: 'bold',
    color: '#1a56db',
  },
  tableContainer: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    overflow: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    padding: '1rem',
    textAlign: 'left',
    backgroundColor: '#f9fafb',
    borderBottom: '2px solid #e5e7eb',
    fontWeight: '600',
  },
  td: {
    padding: '1rem',
    borderBottom: '1px solid #e5e7eb',
  },
  select: {
    padding: '0.5rem',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    fontSize: '0.9rem',
  },
  statusBadge: {
    padding: '0.25rem 0.75rem',
    borderRadius: '20px',
    color: 'white',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  actionBtn: {
    padding: '0.5rem 1rem',
    backgroundColor: '#1a56db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    marginRight: '0.5rem',
    marginBottom: '0.5rem',
  },
  loading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px',
    fontSize: '1.2rem',
    color: '#6b7280',
  },
};

export default Admin;
