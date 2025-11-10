import * as yup from 'yup';

const educationSchema = yup.object().shape({
  institution: yup.string().required('Institución es requerida'),
  degree: yup.string().required('Título es requerido'),
  field: yup.string().optional(),
  startDate: yup.string().optional(),
  endDate: yup.string().optional(),
  description: yup.string().optional(),
});

const workExperienceSchema = yup.object().shape({
  company: yup.string().required('Empresa es requerida'),
  position: yup.string().required('Puesto es requerido'),
  startDate: yup.string().optional(),
  endDate: yup.string().optional(),
  description: yup.string().optional(),
  responsibilities: yup.string().optional(),
});

export const candidateSchema = yup.object().shape({
  firstName: yup.string().required('Nombre es requerido'),
  lastName: yup.string().required('Apellido es requerido'),
  email: yup.string().email('Email inválido').required('Email es requerido'),
  phone: yup.string().required('Teléfono es requerido'),
  address: yup.string().optional(),
  education: yup.array().of(educationSchema).min(1, 'Debe tener al menos una educación').required(),
  workExperience: yup.array().of(workExperienceSchema).min(1, 'Debe tener al menos una experiencia laboral').required(),
  cv: yup.mixed<File>().nullable().test(
    'fileType',
    'Solo se permiten archivos PDF o DOCX',
    (value) => {
      if (!value) return true; // Permitir null, validaremos requerido manualmente
      const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      return allowedTypes.includes((value as File).type);
    }
  ).test(
    'fileSize',
    'El archivo no debe exceder 5MB',
    (value) => {
      if (!value) return true;
      return (value as File).size <= 5 * 1024 * 1024;
    }
  ).optional(),
});

export const loginSchema = yup.object().shape({
  email: yup.string().trim().email('Email inválido').required('Email es requerido'),
  password: yup.string().trim().min(1, 'Password es requerido').required('Password es requerido'),
});

