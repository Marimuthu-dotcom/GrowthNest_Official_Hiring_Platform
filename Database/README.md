# GrowthNest Hiring Portal — MySQL Database (Phase 1)

Database name: `growthnest_hiring` (UTF-8 `utf8mb4`, `InnoDB`, UTC timestamps).

## Execution Order in MySQL Workbench

Execute the SQL scripts in the exact numeric order below so foreign-key dependencies resolve cleanly:

### 1. Schema Creation (`Database/schema/`)
1. `00_create_database.sql`
2. `01_roles.sql`
3. `02_users.sql`
4. `03_departments.sql`
5. `04_candidate_profiles.sql`
6. `05_candidate_education.sql`
7. `06_candidate_experience.sql`
8. `07_skills.sql`
9. `08_candidate_skills.sql`
10. `09_jobs.sql`
11. `10_job_skills.sql`
12. `11_resumes.sql`
13. `12_applications.sql`
14. `13_application_status_history.sql`
15. `14_saved_jobs.sql`
16. `15_interviews.sql`
17. `16_notifications.sql`
18. `17_conversations.sql`
19. `18_conversation_participants.sql`
20. `19_messages.sql`

### 2. Demonstration Seed Data (`Database/seeds/`)
1. `01_seed_roles.sql`
2. `02_seed_departments.sql`
3. `03_seed_skills.sql`
4. `04_seed_jobs.sql`
5. `05_seed_job_skills.sql`

## Design Notes
- Duplicate applications per `(job_id, candidate_user_id)` are blocked via unique constraint `uq_application_job_candidate`.
- Resume files store AWS S3 object keys (`s3_object_key`) and metadata only — no binary blobs are stored in MySQL.
- `application_status_history` stores the complete timeline independently from `applications.current_status`.
- SQL files are the authoritative schema source; the Flask app does **not** run `db.create_all()`.
