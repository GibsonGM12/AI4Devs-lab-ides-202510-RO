import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CandidateForm } from '../../components/candidates/CandidateForm/CandidateForm';
import { CandidateFormData } from '../../types/candidate.types';
import { candidatesService } from '../../services/candidates.service';
import { Alert } from '../../components/common/Alert/Alert';
import styles from './AddCandidate.module.css';

export const AddCandidate: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (data: CandidateFormData) => {
    setIsLoading(true);
    setAlert(null);

    try {
      await candidatesService.createCandidate(data);
      setAlert({ type: 'success', message: 'Candidato agregado exitosamente' });
      
      // Redirigir a la lista de candidatos después de 2 segundos
      setTimeout(() => {
        navigate('/candidates');
      }, 2000);
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Error al crear el candidato';
      setAlert({ type: 'error', message: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className={styles.container}>
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}
      <CandidateForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isLoading}
      />
    </div>
  );
};

