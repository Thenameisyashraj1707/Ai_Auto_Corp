from fastapi import APIRouter
from app.core.workflow import run_workflow

router = APIRouter()

@router.get("/run")
def run(task: str = "employee"):
    
    workflows = {
        "employee": "Employee onboarding in a corporate HR system",
        "bug": "Fixing a production software bug",
        "support": "Handling a customer support ticket",
        "devops": "Deploying an application to production"
    }

    selected_task = workflows.get(task, workflows["employee"])

    result = run_workflow(selected_task)

    return result