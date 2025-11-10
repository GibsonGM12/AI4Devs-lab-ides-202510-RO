import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Header } from '../../components/layout/Header/Header';
import { Button } from '../../components/common/Button/Button';
import styles from './Dashboard.module.css';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <div className={styles.welcome}>
          <h1>Bienvenido, {user?.name || user?.email}</h1>
          <p>Gestiona tus candidatos de manera eficiente</p>
        </div>
        <div className={styles.actions}>
          <Button
            variant="secondary"
            onClick={() => navigate('/candidates')}
            className={styles.viewButton}
          >
            Ver Candidatos
          </Button>
          <Button
            variant="primary"
            onClick={() => navigate('/candidates/new')}
            className={styles.addButton}
          >
            + Añadir Candidato
          </Button>
        </div>
      </main>
    </div>
  );
};

