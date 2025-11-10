import api from './api';
import { CandidateFormData } from '../types/candidate.types';

export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  cvPath?: string;
  createdAt: string;
  updatedAt: string;
  education: Array<{
    id: number;
    institution: string;
    degree: string;
    field?: string;
    startDate?: string;
    endDate?: string;
    description?: string;
  }>;
  workExperience: Array<{
    id: number;
    company: string;
    position: string;
    startDate?: string;
    endDate?: string;
    description?: string;
    responsibilities?: string;
  }>;
  recruiter: {
    id: number;
    email: string;
    name: string | null;
  };
}

export const candidatesService = {
  async createCandidate(data: CandidateFormData): Promise<any> {
    const formData = new FormData();
    
    formData.append('firstName', data.firstName);
    formData.append('lastName', data.lastName);
    formData.append('email', data.email);
    formData.append('phone', data.phone);
    if (data.address) {
      formData.append('address', data.address);
    }
    formData.append('education', JSON.stringify(data.education));
    formData.append('workExperience', JSON.stringify(data.workExperience));
    
    if (data.cv) {
      formData.append('cv', data.cv);
    }

    const response = await api.post('/api/candidates', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },

  async getCandidates(): Promise<Candidate[]> {
    const response = await api.get<Candidate[]>('/api/candidates');
    return response.data;
  },
};
