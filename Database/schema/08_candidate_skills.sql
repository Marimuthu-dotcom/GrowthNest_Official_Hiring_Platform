USE growthnest_hiring;

CREATE TABLE IF NOT EXISTS candidate_skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  candidate_profile_id INT NOT NULL,
  skill_id INT NOT NULL,
  proficiency VARCHAR(40) NULL,
  CONSTRAINT uq_candidate_skill UNIQUE (candidate_profile_id, skill_id),
  CONSTRAINT fk_cand_skills_profile FOREIGN KEY (candidate_profile_id) REFERENCES candidate_profiles(id) ON DELETE CASCADE,
  CONSTRAINT fk_cand_skills_skill FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
