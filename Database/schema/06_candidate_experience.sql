USE growthnest_hiring;

CREATE TABLE IF NOT EXISTS candidate_experience (
  id INT AUTO_INCREMENT PRIMARY KEY,
  candidate_profile_id INT NOT NULL,
  company_name VARCHAR(160) NOT NULL,
  role_title VARCHAR(160) NOT NULL,
  start_date DATE NULL,
  end_date DATE NULL,
  is_current TINYINT(1) NOT NULL DEFAULT 0,
  description TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_candidate_exp_profile FOREIGN KEY (candidate_profile_id) REFERENCES candidate_profiles(id) ON DELETE CASCADE,
  INDEX idx_candidate_exp_profile (candidate_profile_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
