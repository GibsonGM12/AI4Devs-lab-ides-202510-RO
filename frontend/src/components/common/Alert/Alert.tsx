import React from 'react';
import styles from './Alert.module.css';

interface AlertProps {
  type?: 'success' | 'error' | 'info' | 'warning';
  message: string;
  onClose?: () => void;
}

export const Alert: React.FC<AlertProps> = ({ type = 'info', message, onClose }) => {
  return (
    <div
      className={`${styles.alert} ${styles[type]}`}
      role="alert"
      aria-live="polite"
    >
      <span>{message}</span>
      {onClose && (
        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Cerrar"
        >
          ×
        </button>
      )}
    </div>
  );
};

