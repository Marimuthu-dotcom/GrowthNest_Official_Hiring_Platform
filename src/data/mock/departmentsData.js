/**
 * Demonstration Department Records (Phase 1)
 * Used ONLY in explicit demo mode when the Flask/MySQL backend is unavailable.
 * Mirrors Database/seeds/02_seed_departments.sql.
 */

export const demoDepartments = [
  {
    id: 1,
    name: 'Software Engineering',
    slug: 'software-engineering',
    description: 'Core systems, platform architecture, APIs, and distributed backend services.',
    openCount: 3,
  },
  {
    id: 2,
    name: 'Frontend Development',
    slug: 'frontend-development',
    description: 'Responsive web interfaces, design systems, accessibility, and interactive performance.',
    openCount: 2,
  },
  {
    id: 3,
    name: 'Backend Development',
    slug: 'backend-development',
    description: 'Scalable API design, relational database modeling, and reliable service integrations.',
    openCount: 2,
  },
  {
    id: 4,
    name: 'Full-Stack Development',
    slug: 'full-stack-development',
    description: 'End-to-end feature ownership across client applications and server workflows.',
    openCount: 1,
  },
  {
    id: 5,
    name: 'UI/UX Design',
    slug: 'ui-ux-design',
    description: 'User research, interface systems, interaction flows, and product usability testing.',
    openCount: 1,
  },
  {
    id: 6,
    name: 'Data and AI',
    slug: 'data-and-ai',
    description: 'Data pipelines, analytics foundations, and applied machine learning workflows.',
    openCount: 1,
  },
  {
    id: 7,
    name: 'Cloud and DevOps',
    slug: 'cloud-and-devops',
    description: 'CI/CD automation, cloud infrastructure, observability, and deployment reliability.',
    openCount: 1,
  },
  {
    id: 8,
    name: 'Quality Assurance',
    slug: 'quality-assurance',
    description: 'Automated testing suites, regression coverage, and release quality standards.',
    openCount: 1,
  },
  {
    id: 9,
    name: 'Internships',
    slug: 'internships',
    description: 'Structured mentorship tracks for students and recent graduates entering software teams.',
    openCount: 2,
  },
];
