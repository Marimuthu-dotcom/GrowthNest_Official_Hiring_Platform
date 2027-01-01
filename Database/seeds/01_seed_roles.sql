USE growthnest_hiring;

INSERT IGNORE INTO roles (name, description) VALUES
  ('candidate', 'External applicant exploring roles and submitting applications'),
  ('hr', 'Internal recruiter managing job postings, screening, and interviews'),
  ('admin', 'Platform administrator managing HR accounts, departments, and settings');
