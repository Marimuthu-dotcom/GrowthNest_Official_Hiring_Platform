from app.repositories.department_repository import list_all_departments


def get_public_departments():
    return [dept.to_dict() for dept in list_all_departments()]
