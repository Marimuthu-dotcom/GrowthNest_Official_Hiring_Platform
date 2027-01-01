import api from './api';
import appConfig from '../config/appConfig';
import { demoDepartments } from '../data/mock/departmentsData';

/**
 * Fetches departments from the Flask/MySQL API.
 * In Phase 1 preview environments where Flask is offline, explicitly returns
 * { source: 'demo' } when demo mode is enabled — never silently claiming MySQL origin.
 */
export async function fetchDepartments() {
  try {
    const { data } = await api.get('/departments');
    return {
      items: data?.data || data || [],
      source: 'api',
      error: null,
    };
  } catch (err) {
    if (appConfig.enableDemoMode) {
      return {
        items: demoDepartments,
        source: 'demo',
        error: err.message,
      };
    }
    throw err;
  }
}
