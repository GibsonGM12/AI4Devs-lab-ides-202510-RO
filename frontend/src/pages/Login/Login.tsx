import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../../utils/validators';
import { useAuth } from '../../hooks/useAuth';
import { Input } from '../../components/common/Input/Input';
import { Button } from '../../components/common/Button/Button';
import { Alert } from '../../components/common/Alert/Alert';
import styles from './Login.module.css';

interface LoginFormData {
  email: string;
  password: string;
}

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    // @ts-ignore - yupResolver type inference issue
    resolver: yupResolver(loginSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    shouldFocusError: false,
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    console.log('onSubmit called with data:', data);
    setShowErrors(true);
    setIsLoading(true);
    setError(null);

    try {
      console.log('Attempting login...');
      await login(data);
      console.log('Login successful, navigating...');
      navigate('/');
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  const onError = (errors: any) => {
    console.log('Form validation errors:', errors);
    setShowErrors(true);
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Iniciar Sesión</h1>
        <p className={styles.subtitle}>Sistema de Gestión de Candidatos ATS</p>

        {error && <Alert type="error" message={error} />}

        <form onSubmit={handleSubmit(onSubmit, onError)} className={styles.form}>
          <Input
            label="Email"
            type="email"
            {...register('email')}
            error={showErrors && errors.email ? errors.email.message : undefined}
            autoComplete="email"
          />
          <Input
            label="Password"
            type="password"
            {...register('password')}
            error={showErrors && errors.password ? errors.password.message : undefined}
            autoComplete="current-password"
          />
          <Button type="submit" variant="primary" disabled={isLoading} className={styles.submitButton}>
            {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </Button>
        </form>
      </div>
    </div>
  );
};

