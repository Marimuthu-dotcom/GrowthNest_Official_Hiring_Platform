from datetime import datetime, timezone
from app.extensions import db


class CandidateEducation(db.Model):
    __tablename__ = "candidate_education"

    id = db.Column(db.Integer, primary_key=True)
    candidate_profile_id = db.Column(db.Integer, db.ForeignKey("candidate_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    institution = db.Column(db.String(180), nullable=False)
    degree = db.Column(db.String(140), nullable=False)
    field_of_study = db.Column(db.String(140), nullable=True)
    start_year = db.Column(db.SmallInteger, nullable=True)
    end_year = db.Column(db.SmallInteger, nullable=True)
    grade = db.Column(db.String(50), nullable=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
