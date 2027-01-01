-- Reference Queries: users & roles tables
USE growthnest_hiring;

SELECT u.id, u.full_name, u.email, r.name AS role_name, u.is_active, u.created_at
FROM users u
INNER JOIN roles r ON r.id = u.role_id
ORDER BY u.created_at DESC;
