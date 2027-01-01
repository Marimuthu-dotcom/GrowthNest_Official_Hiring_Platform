from sqlalchemy.orm import joinedload
from app.models.job import Job
from app.models.department import Department


def query_published_jobs(page=1, per_page=20, department=None, experience_level=None, work_mode=None, search=None):
    query = (
        Job.query
        .options(joinedload(Job.department), joinedload(Job.skills))
        .filter(Job.status == "published")
    )

    if department:
        query = query.join(Department).filter(Department.name == department)
    if experience_level:
        query = query.filter(Job.experience_level == experience_level)
    if work_mode:
        query = query.filter(Job.work_mode == work_mode)
    if search:
        pattern = f"%{search.strip()}%"
        query = query.filter(Job.title.ilike(pattern) | Job.summary.ilike(pattern))

    pagination = query.order_by(Job.posted_date.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )
    return pagination.items, pagination.total


def find_published_job_by_id(job_id):
    return (
        Job.query
        .options(joinedload(Job.department), joinedload(Job.skills))
        .filter(Job.id == job_id, Job.status == "published")
        .first()
    )
