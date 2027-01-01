/**
 * Application Configuration (Phase 1)
 */

export const appConfig = {
  apiBaseUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  enableDemoMode: import.meta.env.VITE_ENABLE_DEMO_MODE !== 'false',
  phaseLabel: 'Phase 1 UI & Foundation Preview',
  requestTimeoutMs: 6000,
  launchScreenSessionKey: 'gn_launch_screen_seen_v1',
  demoRoleStorageKey: 'gn_demo_role_v1',
  savedJobsStorageKey: 'gn_saved_jobs_v1',
  roles: {
    CANDIDATE: 'candidate',
    HR: 'hr',
    ADMIN: 'admin',
  },
};

export default appConfig;
