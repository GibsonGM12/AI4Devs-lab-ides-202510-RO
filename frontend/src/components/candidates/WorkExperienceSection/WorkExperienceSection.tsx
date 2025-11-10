import React from 'react';
import { UseFormRegister, FieldErrors, UseFormSetValue, UseFormWatch } from 'react-hook-form';
import { CandidateFormData } from '../../../types/candidate.types';
import { Input } from '../../common/Input/Input';
import { Autocomplete } from '../../common/Autocomplete/Autocomplete';
import { autocompleteService } from '../../../services/autocomplete.service';
import { Button } from '../../common/Button/Button';
import styles from './WorkExperienceSection.module.css';

interface WorkExperienceSectionProps {
  index: number;
  register: UseFormRegister<CandidateFormData>;
  errors: FieldErrors<CandidateFormData>;
  setValue: UseFormSetValue<CandidateFormData>;
  watch: UseFormWatch<CandidateFormData>;
  onRemove: () => void;
}

export const WorkExperienceSection: React.FC<WorkExperienceSectionProps> = ({
  index,
  register,
  errors,
  setValue,
  watch,
  onRemove,
}) => {
  const companyValue = watch(`workExperience.${index}.company`);

  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <h3>Experiencia {index + 1}</h3>
        <Button type="button" variant="danger" onClick={onRemove}>
          Eliminar
        </Button>
      </div>
      <Autocomplete
        label="Empresa"
        value={companyValue || ''}
        onChange={(value) => setValue(`workExperience.${index}.company`, value)}
        onSelect={(option) => setValue(`workExperience.${index}.company`, option.name)}
        onCreateNew={async (name) => await autocompleteService.createCompany(name)}
        searchFunction={async (query) => await autocompleteService.searchCompanies(query)}
        error={errors.workExperience?.[index]?.company?.message}
        required
      />
      <Input
        label="Puesto"
        {...register(`workExperience.${index}.position`)}
        error={errors.workExperience?.[index]?.position?.message}
        required
      />
      <div className={styles.dateRow}>
        <Input
          label="Fecha inicio"
          type="date"
          {...register(`workExperience.${index}.startDate`)}
          error={errors.workExperience?.[index]?.startDate?.message}
        />
        <Input
          label="Fecha fin"
          type="date"
          {...register(`workExperience.${index}.endDate`)}
          error={errors.workExperience?.[index]?.endDate?.message}
        />
      </div>
      <Input
        label="Descripción"
        {...register(`workExperience.${index}.description`)}
        error={errors.workExperience?.[index]?.description?.message}
      />
      <div className={styles.textareaWrapper}>
        <label htmlFor={`responsibilities-${index}`} className={styles.label}>
          Responsabilidades
        </label>
        <textarea
          id={`responsibilities-${index}`}
          {...register(`workExperience.${index}.responsibilities`)}
          className={styles.textarea}
          rows={4}
        />
      </div>
    </div>
  );
};

