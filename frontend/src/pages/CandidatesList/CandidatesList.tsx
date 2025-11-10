import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../components/layout/Header/Header';
import { Button } from '../../components/common/Button/Button';
import { candidatesService, Candidate } from '../../services/candidates.service';
import { Alert } from '../../components/common/Alert/Alert';
import styles from './CandidatesList.module.css';

export const CandidatesList: React.FC = () => {
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
    try {
      setIsLoading(true);
      const data = await candidatesService.getCandidates();
      setCandidates(data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al cargar candidatos');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <div className={styles.header}>
          <h1>Candidatos</h1>
          <Button variant="primary" onClick={() => navigate('/candidates/new')}>
            + Añadir Candidato
          </Button>
        </div>

        {error && (
          <Alert type="error" message={error} onClose={() => setError(null)} />
        )}

        {isLoading ? (
          <div className={styles.loading}>Cargando candidatos...</div>
        ) : candidates.length === 0 ? (
          <div className={styles.empty}>
            <p>No hay candidatos registrados.</p>
            <Button variant="primary" onClick={() => navigate('/candidates/new')}>
              Añadir Primer Candidato
            </Button>
          </div>
        ) : (
          <div className={styles.candidatesGrid}>
            {candidates.map((candidate) => (
              <div key={candidate.id} className={styles.candidateCard}>
                <div className={styles.cardHeader}>
                  <h2>
                    {candidate.firstName} {candidate.lastName}
                  </h2>
                  <span className={styles.date}>
                    {formatDate(candidate.createdAt)}
                  </span>
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.infoRow}>
                    <strong>Email:</strong>
                    <span>{candidate.email}</span>
                  </div>
                  <div className={styles.infoRow}>
                    <strong>Teléfono:</strong>
                    <span>{candidate.phone}</span>
                  </div>
                  {candidate.address && (
                    <div className={styles.infoRow}>
                      <strong>Dirección:</strong>
                      <span>{candidate.address}</span>
                    </div>
                  )}
                  <div className={styles.section}>
                    <strong>Educación:</strong>
                    {candidate.education.length > 0 ? (
                      <ul>
                        {candidate.education.map((edu, idx) => (
                          <li key={idx}>
                            {edu.degree} - {edu.institution}
                            {edu.field && ` (${edu.field})`}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className={styles.noData}>No especificada</span>
                    )}
                  </div>
                  <div className={styles.section}>
                    <strong>Experiencia Laboral:</strong>
                    {candidate.workExperience.length > 0 ? (
                      <ul>
                        {candidate.workExperience.map((work, idx) => (
                          <li key={idx}>
                            {work.position} en {work.company}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className={styles.noData}>No especificada</span>
                    )}
                  </div>
                  {candidate.cvPath && (
                    <div className={styles.cvLink}>
                      <a
                        href={`http://localhost:3010/${candidate.cvPath}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ver CV
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

