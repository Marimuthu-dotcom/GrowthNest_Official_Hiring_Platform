-- Reference Queries: departments table
USE growthnest_hiring;

SELECT d.id, d.name, d.slug, COUNT(j.id) AS published_jobs
FROM departments d
LEFT JOIN jobs j ON j.department_id = d.id AND j.status = 'published'
GROUP BY d.id, d.name, d.slug
ORDER BY d.name ASC;
