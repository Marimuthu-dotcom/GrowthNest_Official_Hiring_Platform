-- Reference Queries: applications & history tables
USE growthnest_hiring;

SELECT a.reference_code, j.title AS job_title, u.full_name AS candidate_name, a.current_status, a.applied_at
FROM applications a
INNER JOIN jobs j ON j.id = a.job_id
INNER JOIN users u ON u.id = a.candidate_user_id
ORDER BY a.applied_at DESC;

-- Timeline history for a specific application
SELECT h.status, h.note, h.changed_at
FROM application_status_history h
WHERE h.application_id = 1
ORDER BY h.changed_at ASC;
