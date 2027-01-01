from app.repositories.job_repository import query_published_jobs, find_published_job_by_id


def get_published_jobs(**kwargs):
    jobs, total = query_published_jobs(**kwargs)
    return [job.to_dict() for job in jobs], total


def get_published_job_by_id(job_id):
    job = find_published_job_by_id(job_id)
    return job.to_dict(include_details=True) if job else None
