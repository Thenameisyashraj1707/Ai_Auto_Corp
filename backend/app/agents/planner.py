from app.core.ai_client import call_groq

def planner_agent(task):
    prompt = f"""
You are an expert AI workflow planner.

Task: {task}

Instructions:
- Generate EXACTLY 3 clear, domain-specific steps
- Make them relevant to the task type
- Avoid generic answers
- Keep each step short and actionable

Examples:
Employee Onboarding → HR steps
Bug Fixing → debugging steps
DevOps → deployment steps

Now generate steps:
"""

    response = call_groq(prompt)

    if response:
        steps = response.split("\n")
        return [s.strip("- ").strip() for s in steps if s.strip()][:3]

    return [
        f"Analyze {task}",
        f"Execute {task}",
        f"Validate {task}"
    ]