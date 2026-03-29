from app.core.ai_client import call_groq

def executor_agent(step):
    prompt = f"""
You are an AI executor.

Task step:
{step}

Decide realistically:
- If this step would succeed → return "success"
- If risky/uncertain → return "failed"

Only return ONE word: success or failed
"""

    response = call_groq(prompt)

    if response:
        result = response.lower()
        if "success" in result:
            return {"status": "success", "step": step}

    return {"status": "failed", "step": step}