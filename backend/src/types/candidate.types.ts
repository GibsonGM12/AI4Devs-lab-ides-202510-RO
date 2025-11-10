export interface CreateCandidateDto {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  education: EducationDto[];
  workExperience: WorkExperienceDto[];
}

export interface EducationDto {
  institution: string;
  degree: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export interface WorkExperienceDto {
  company: string;
  position: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  responsibilities?: string;
}

