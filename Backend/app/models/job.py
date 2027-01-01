from datetime import datetime, timezone
from app.extensions import db


class Job(db.Model):
    __tablename__ = "jobs"

    id = db.Column(db.Integer, primary_key=True)
    department_id = db.Column(db.Integer, db.ForeignKey("departments.id"), nullable=False, index=True)
    created_by = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=True)
    title = db.Column(db.String(180), nullable=False)
    slug = db.Column(db.String(200), nullable=False, unique=True, index=True)
    location = db.Column(db.String(140), nullable=False)
    work_mode = db.Column(db.String(40), nullable=False, default="Hybrid")
    employment_type = db.Column(db.String(60), nullable=False, default="Full-Time")
    experience_level = db.Column(db.String(60), nullable=False)
    experience_range = db.Column(db.String(80), nullable=True)
    summary = db.Column(db.Text, nullable=False)
    overview = db.Column(db.Text, nullable=False)
    responsibilities_json = db.Column(db.JSON, nullable=True)
    required_qualifications_json = db.Column(db.JSON, nullable=True)
    preferred_qualifications_json = db.Column(db.JSON, nullable=True)
    status = db.Column(db.String(30), nullable=False, default="draft", index=True)
    featured = db.Column(db.Boolean, nullable=False, default=False)
    posted_date = db.Column(db.Date, nullable=True)
    deadline = db.Column(db.Date, nullable=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
    updated_at = db.Column(
        db.DateTime,
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    department = db.relationship("Department", backref="jobs")
    skills = db.relationship("Skill", secondary="job_skills", lazy="subquery")

    def to_dict(self, include_details=False):
        payload = {
            "id": self.id,
            "slug": self.slug,
            "title": self.title,
            "department_id": self.department_id,
            "department_name": self.department.name if self.department else None,
            "location": self.location,
            "work_mode": self.work_mode,
            "employment_type": self.employment_type,
            "experience_level": self.experience_level,
            "experience_range": self.experience_range,
            "summary": self.summary,
            "status": self.status,
            "featured": self.featured,
            "posted_date": self.posted_date.isoformat() if self.posted_date else None,
            "deadline": self.deadline.isoformat() if self.deadline else None,
            "skills": [s.name for s in self.skills],
        }
        if include_details:
            payload.update({
                "overview": self.overview,
                "responsibilities": self.responsibilities_json or [],
                "required_qualifications": self.required_qualifications_json or [],
                "preferred_qualifications": self.preferred_qualifications_json or [],
            })
        return payload
