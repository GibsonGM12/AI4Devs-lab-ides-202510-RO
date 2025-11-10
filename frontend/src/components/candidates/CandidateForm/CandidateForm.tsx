import React from 'react';
import { useForm, useFieldArray, SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { candidateSchema } from '../../../utils/validators';
import { CandidateFormData } from '../../../types/candidate.types';
import { Input } from '../../common/Input/Input';
import { FileUpload } from '../../common/FileUpload/FileUpload';
import { EducationSection } from '../EducationSection/EducationSection';
import { WorkExperienceSection } from '../WorkExperienceSection/WorkExperienceSection';
import { Button } from '../../common/Button/Button';
import styles from './CandidateForm.module.css';

interface CandidateFormProps {
  onSubmit: (data: CandidateFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export const CandidateForm: React.FC<CandidateFormProps> = ({
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CandidateFormData>({
    // @ts-ignore - yupResolver type inference issue
    resolver: yupResolver(candidateSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      education: [{ institution: '', degree: '', field: '', startDate: '', endDate: '', description: '' }],
      workExperience: [{ company: '', position: '', startDate: '', endDate: '', description: '', responsibilities: '' }],
    },
  });

  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({
    control,
    name: 'education',
  });

  const {
    fields: workExperienceFields,
    append: appendWorkExperience,
    remove: removeWorkExperience,
  } = useFieldArray({
    control,
    name: 'workExperience',
  });

  const cvFile = watch('cv');

  const handleFormSubmit = async (data: CandidateFormData) => {
    if (!cvFile) {
      alert('Por favor, selecciona un archivo CV');
      return;
    }
    // Asegurar que cv esté incluido en los datos
    const formData: CandidateFormData = {
      ...data,
      cv: cvFile,
    };
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit as any)} className={styles.form}>
      <h2 className={styles.title}>Información del Candidato</h2>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Información Personal</h3>
        <div className={styles.row}>
          <Input
            label="Nombre"
            {...register('firstName')}
            error={errors.firstName?.message}
            required
          />
          <Input
            label="Apellido"
            {...register('lastName')}
            error={errors.lastName?.message}
            required
          />
        </div>
        <Input
          label="Email"
          type="email"
          {...register('email')}
          error={errors.email?.message}
          required
        />
        <Input
          label="Teléfono"
          type="tel"
          {...register('phone')}
          error={errors.phone?.message}
          required
        />
        <Input
          label="Dirección"
          {...register('address')}
          error={errors.address?.message}
        />
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Educación</h3>
          <Button
            type="button"
            variant="secondary"
            onClick={() => appendEducation({ institution: '', degree: '', field: '', startDate: '', endDate: '', description: '' })}
          >
            + Agregar Educación
          </Button>
        </div>
        {educationFields.map((field, index) => (
          <EducationSection
            key={field.id}
            index={index}
            register={register}
            errors={errors}
            setValue={setValue}
            watch={watch}
            onRemove={() => removeEducation(index)}
          />
        ))}
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Experiencia Laboral</h3>
          <Button
            type="button"
            variant="secondary"
            onClick={() => appendWorkExperience({ company: '', position: '', startDate: '', endDate: '', description: '', responsibilities: '' })}
          >
            + Agregar Experiencia
          </Button>
        </div>
        {workExperienceFields.map((field, index) => (
          <WorkExperienceSection
            key={field.id}
            index={index}
            register={register}
            errors={errors}
            setValue={setValue}
            watch={watch}
            onRemove={() => removeWorkExperience(index)}
          />
        ))}
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Documentos</h3>
        <FileUpload
          label="CV (PDF o DOCX)"
          value={cvFile || null}
          onChange={(file) => setValue('cv', file || undefined)}
          error={errors.cv?.message}
          required
        />
      </section>

      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isLoading}>
          Cancelar
        </Button>
        <Button type="submit" variant="primary" disabled={isLoading}>
          {isLoading ? 'Guardando...' : 'Guardar Candidato'}
        </Button>
      </div>
    </form>
  );
};

