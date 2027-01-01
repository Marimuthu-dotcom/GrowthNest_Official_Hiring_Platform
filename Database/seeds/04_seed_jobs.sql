USE growthnest_hiring;

INSERT IGNORE INTO jobs (
  id, department_id, title, slug, location, work_mode, employment_type,
  experience_level, experience_range, summary, overview,
  responsibilities_json, required_qualifications_json, preferred_qualifications_json,
  status, featured, posted_date, deadline
) VALUES
(
  1, 2, 'Junior Frontend Developer (React)', 'junior-frontend-developer-react',
  'Bengaluru, India', 'Hybrid', 'Full-Time', 'Fresher', '0–1 years',
  'Build clean, accessible interfaces for internal and customer-facing web applications alongside senior frontend engineers.',
  'Contribute directly to GrowthNest React and Tailwind CSS component libraries with a strong emphasis on accessibility and responsiveness.',
  JSON_ARRAY('Implement responsive UI components using React and Tailwind CSS.', 'Collaborate with designers on accessible contrast and layout.'),
  JSON_ARRAY('Bachelor degree in CS/IT or equivalent project work.', 'Solid HTML5, CSS3, ES6+ JavaScript, and React basics.'),
  JSON_ARRAY('Familiarity with GSAP animations or API testing.'),
  'published', 1, '2026-12-18', '2027-01-31'
),
(
  2, 3, 'Backend Engineer (Python / Flask)', 'backend-engineer-python-flask',
  'Hyderabad, India', 'Hybrid', 'Full-Time', 'Experienced', '2–5 years',
  'Design modular Flask services, normalized relational schemas, and secure API contracts powering GrowthNest software products.',
  'Value clean domain boundaries, readable SQLAlchemy models, and predictable REST API contracts.',
  JSON_ARRAY('Architect modular Flask blueprints with service/repository separation.', 'Design normalized MySQL schemas and indexes.'),
  JSON_ARRAY('2+ years building REST APIs with Python.', 'Strong experience with MySQL or PostgreSQL schema design.'),
  JSON_ARRAY('Familiarity with AWS S3 signed URL patterns.'),
  'published', 1, '2026-12-15', '2027-02-10'
),
(
  3, 4, 'Full-Stack Software Engineer', 'full-stack-software-engineer',
  'Bengaluru, India', 'Remote', 'Full-Time', 'Experienced', '3–6 years',
  'Own product slices end-to-end — from database design and Flask APIs to responsive React user workflows.',
  'Partner directly with product leads to deliver cohesive full-stack features across web applications.',
  JSON_ARRAY('Lead scoping and delivery of cross-stack features.', 'Mentor junior engineers through code reviews.'),
  JSON_ARRAY('3+ years shipping React and Python/Node web applications.', 'Proficiency in relational database modeling.'),
  JSON_ARRAY('Exposure to design systems and automated testing.'),
  'published', 1, '2026-12-12', '2027-02-15'
),
(
  4, 5, 'Product UI/UX Designer', 'product-ui-ux-designer',
  'Pune, India', 'Hybrid', 'Full-Time', 'Experienced', '2–4 years',
  'Shape calm, high-clarity interfaces and maintain our shared component guidelines across internal and public platforms.',
  'Design thoughtful web workflows prioritizing speed, readability, and accessible visual hierarchy.',
  JSON_ARRAY('Maintain scalable Figma component libraries.', 'Deliver responsive prototypes for desktop and mobile.'),
  JSON_ARRAY('Portfolio demonstrating shipped web application UI/UX.', 'Strong command of typography and WCAG contrast.'),
  JSON_ARRAY('Basic familiarity with HTML/CSS and component frameworks.'),
  'published', 1, '2026-12-10', '2027-01-28'
),
(
  5, 9, 'Software Engineering Intern', 'software-engineering-intern',
  'Bengaluru, India', 'On-Site', 'Internship', 'Intern', 'Final-year students',
  'A guided 6-month engineering internship with direct mentorship, weekly learning reviews, and hands-on product contributions.',
  'Pair with an engineer to ship scoped internal tooling and web features while mastering software fundamentals.',
  JSON_ARRAY('Build scoped frontend or backend tasks.', 'Write clear documentation and unit tests.'),
  JSON_ARRAY('Pursuing CS/IT degree or recent graduate.', 'Coursework or projects in Python, JavaScript, or SQL.'),
  JSON_ARRAY('Curiosity about full-stack web architecture.'),
  'published', 0, '2026-12-20', '2027-01-20'
);
