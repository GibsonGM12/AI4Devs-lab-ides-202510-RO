import React from 'react';
import { UseFormRegister, FieldErrors, UseFormSetValue, UseFormWatch } from 'react-hook-form';
import { CandidateFormData } from '../../../types/candidate.types';
import { Input } from '../../common/Input/Input';
import { Autocomplete } from '../../common/Autocomplete/Autocomplete';
import { autocompleteService } from '../../../services/autocomplete.service';
import { Button } from '../../common/Button/Button';
import styles from './EducationSection.module.css';

interface EducationSectionProps {
  index: number;
  register: UseFormRegister<CandidateFormData>;
  errors: FieldErrors<CandidateFormData>;
  setValue: UseFormSetValue<CandidateFormData>;
  watch: UseFormWatch<CandidateFormData>;
  onRemove: () => void;
}

export const EducationSection: React.FC<EducationSectionProps> = ({
  index,
  register,
  errors,
  setValue,
  watch,
  onRemove,
}) => {
  const institutionValue = watch(`education.${index}.institution`);

  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <h3>Educación {index + 1}</h3>
        <Button type="button" variant="danger" onClick={onRemove}>
          Eliminar
        </Button>
      </div>
      <Autocomplete
        label="Institución"
        value={institutionValue || ''}
        onChange={(value) => setValue(`education.${index}.institution`, value)}
        onSelect={(option) => setValue(`education.${index}.institution`, option.name)}
        onCreateNew={async (name) => await autocompleteService.createInstitution(name)}
        searchFunction={async (query) => await autocompleteService.searchInstitutions(query)}
        error={errors.education?.[index]?.institution?.message}
        required
      />
      <Input
        label="Título/Grado"
        {...register(`education.${index}.degree`)}
        error={errors.education?.[index]?.degree?.message}
        required
      />
      <Input
        label="Campo de estudio"
        {...register(`education.${index}.field`)}
        error={errors.education?.[index]?.field?.message}
      />
      <div className={styles.dateRow}>
        <Input
          label="Fecha inicio"
          type="date"
          {...register(`education.${index}.startDate`)}
          error={errors.education?.[index]?.startDate?.message}
        />
        <Input
          label="Fecha fin"
          type="date"
          {...register(`education.${index}.endDate`)}
          error={errors.education?.[index]?.endDate?.message}
        />
      </div>
      <Input
        label="Descripción"
        {...register(`education.${index}.description`)}
        error={errors.education?.[index]?.description?.message}
      />
    </div>
  );
};

