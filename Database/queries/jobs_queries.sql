-- Reference Queries: jobs table
USE growthnest_hiring;

-- All published jobs with department names
SELECT j.id, j.title, d.name AS department, j.location, j.work_mode, j.experience_level, j.posted_date
FROM jobs j
INNER JOIN departments d ON d.id = j.department_id
WHERE j.status = 'published'
ORDER BY j.posted_date DESC;

-- Published jobs joined with required skills
SELECT j.id, j.title, GROUP_CONCAT(s.name ORDER BY s.name SEPARATOR ', ') AS required_skills
FROM jobs j
LEFT JOIN job_skills js ON js.job_id = j.id
LEFT JOIN skills s ON s.id = js.skill_id
WHERE j.status = 'published'
GROUP BY j.id, j.title;
