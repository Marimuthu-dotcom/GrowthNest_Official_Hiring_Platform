USE growthnest_hiring;

CREATE TABLE IF NOT EXISTS applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  reference_code VARCHAR(40) NOT NULL,
  job_id INT NOT NULL,
  candidate_user_id INT NOT NULL,
  resume_id INT NULL,
  current_status VARCHAR(50) NOT NULL DEFAULT 'Application Submitted',
  cover_note TEXT NULL,
  applied_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT uq_applications_reference UNIQUE (reference_code),
  CONSTRAINT uq_application_job_candidate UNIQUE (job_id, candidate_user_id),
  CONSTRAINT fk_applications_job FOREIGN KEY (job_id) REFERENCES jobs(id),
  CONSTRAINT fk_applications_candidate FOREIGN KEY (candidate_user_id) REFERENCES users(id),
  CONSTRAINT fk_applications_resume FOREIGN KEY (resume_id) REFERENCES resumes(id) ON DELETE SET NULL,
  INDEX idx_applications_status (current_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
