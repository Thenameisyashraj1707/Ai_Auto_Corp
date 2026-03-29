def validator_agent(result):
    import random
    return result["status"] == "success" and random.random() > 0.2