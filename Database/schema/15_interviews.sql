USE growthnest_hiring;

CREATE TABLE IF NOT EXISTS interviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  application_id INT NOT NULL,
  interviewer_name VARCHAR(140) NOT NULL,
  scheduled_at DATETIME NOT NULL,
  mode VARCHAR(50) NOT NULL DEFAULT 'Video Call',
  meeting_link VARCHAR(255) NULL,
  status VARCHAR(40) NOT NULL DEFAULT 'Scheduled',
  feedback_notes TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_interviews_app FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
  INDEX idx_interviews_app (application_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
