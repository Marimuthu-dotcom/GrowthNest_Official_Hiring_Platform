"""
AWS S3 Storage Service Structure (Phase 1 Placeholder)

Stores object key conventions and signed URL contract without requiring
AWS credentials to start the application in Phase 1.
Actual boto3 integration will be added in Phase 2.
"""

from flask import current_app


class StorageService:
    def __init__(self):
        self.bucket = current_app.config.get("AWS_S3_BUCKET", "")
        self.region = current_app.config.get("AWS_REGION", "")

    @property
    def is_configured(self):
        return bool(self.bucket and self.region)

    @staticmethod
    def build_resume_object_key(candidate_user_id, filename):
        safe_name = filename.replace(" ", "_").replace("/", "_")
        return f"resumes/{candidate_user_id}/{safe_name}"

    def generate_signed_download_url(self, object_key, expires_in_seconds=300):
        raise NotImplementedError(
            "AWS S3 presigned URL generation is deferred to Phase 2."
        )
