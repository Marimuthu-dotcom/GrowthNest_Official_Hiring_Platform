import api from './api';
import appConfig from '../config/appConfig';
import { demoJobs } from '../data/mock/jobsData';

/**
 * Fetches published jobs from the Flask/MySQL API.
 * Transparently labels whether records originated from the live API or Phase 1 demo dataset.
 */
export async function fetchJobs(params = {}) {
  try {
    const { data } = await api.get('/jobs', { params });
    return {
      items: data?.data || data?.jobs || [],
      meta: data?.meta || { total: (data?.data || []).length },
      source: 'api',
      error: null,
    };
  } catch (err) {
    if (appConfig.enableDemoMode) {
      return {
        items: demoJobs,
        meta: { total: demoJobs.length },
        source: 'demo',
        error: err.message,
      };
    }
    throw err;
  }
}

export async function fetchJobById(id) {
  try {
    const { data } = await api.get(`/jobs/${id}`);
    return {
      item: data?.data || data,
      source: 'api',
      error: null,
    };
  } catch (err) {
    if (appConfig.enableDemoMode) {
      const numericId = Number(id);
      const found = demoJobs.find((j) => j.id === numericId || j.slug === id);
      if (!found) {
        return { item: null, source: 'demo', error: 'Job listing not found.' };
      }
      return {
        item: found,
        source: 'demo',
        error: err.message,
      };
    }
    throw err;
  }
}
