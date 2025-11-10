export interface Education {
  institution: string;
  degree: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export interface WorkExperience {
  company: string;
  position: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  responsibilities?: string;
}

export interface CandidateFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  education: Education[];
  workExperience: WorkExperience[];
  cv?: File;
}

export interface Institution {
  id: number;
  name: string;
  createdAt: string;
}

export interface Company {
  id: number;
  name: string;
  createdAt: string;
}

