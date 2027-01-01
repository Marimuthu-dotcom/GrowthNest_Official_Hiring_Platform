USE growthnest_hiring;

CREATE TABLE IF NOT EXISTS candidate_education (
  id INT AUTO_INCREMENT PRIMARY KEY,
  candidate_profile_id INT NOT NULL,
  institution VARCHAR(180) NOT NULL,
  degree VARCHAR(140) NOT NULL,
  field_of_study VARCHAR(140) NULL,
  start_year SMALLINT NULL,
  end_year SMALLINT NULL,
  grade VARCHAR(50) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_candidate_edu_profile FOREIGN KEY (candidate_profile_id) REFERENCES candidate_profiles(id) ON DELETE CASCADE,
  INDEX idx_candidate_edu_profile (candidate_profile_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
