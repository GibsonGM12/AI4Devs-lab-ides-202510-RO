import React from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { Button } from '../../common/Button/Button';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <h1 className={styles.logo}>ATS - Sistema de Candidatos</h1>
        <div className={styles.userInfo}>
          <span className={styles.userName}>{user?.name || user?.email}</span>
          <Button variant="secondary" onClick={logout}>
            Cerrar Sesión
          </Button>
        </div>
      </div>
    </header>
  );
};

