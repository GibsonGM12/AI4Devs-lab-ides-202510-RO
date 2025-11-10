import api from './api';
import { Institution, Company } from '../types/candidate.types';

export const autocompleteService = {
  async searchInstitutions(query: string): Promise<Institution[]> {
    if (!query.trim()) {
      return [];
    }
    const response = await api.get<Institution[]>('/api/autocomplete/institutions', {
      params: { q: query },
    });
    return response.data;
  },

  async searchCompanies(query: string): Promise<Company[]> {
    if (!query.trim()) {
      return [];
    }
    const response = await api.get<Company[]>('/api/autocomplete/companies', {
      params: { q: query },
    });
    return response.data;
  },

  async createInstitution(name: string): Promise<Institution> {
    const response = await api.post<Institution>('/api/autocomplete/institutions', { name });
    return response.data;
  },

  async createCompany(name: string): Promise<Company> {
    const response = await api.post<Company>('/api/autocomplete/companies', { name });
    return response.data;
  },
};

