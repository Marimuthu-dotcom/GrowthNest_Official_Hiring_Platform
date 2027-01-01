import api from './api';

export async function checkBackendHealth() {
  const { data } = await api.get('/health');
  return data;
}

export async function checkDatabaseHealth() {
  const { data } = await api.get('/health/database');
  return data;
}
