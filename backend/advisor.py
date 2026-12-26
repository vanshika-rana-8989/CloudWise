
def recommend_cloud(app_type, users, storage):
    app_type = app_type.lower()

    # IaaS: applications needing more control and resources
    if app_type in ["ai", "data", "gaming"] or storage >= 500:
        return {
            "model": "IaaS",
            "reason": "Your application has high resource or customization needs. IaaS offers greater control over computing infrastructure."
        }

    # PaaS: custom applications with managed infrastructure
    elif app_type in ["web", "mobile"]:
        return {
            "model": "PaaS",
            "reason": "PaaS is a suitable choice for custom web and mobile applications because it simplifies deployment and infrastructure management."
        }

    # SaaS: ready-to-use software
    else:
        return {
            "model": "SaaS",
            "reason": "SaaS is suitable when you need ready-to-use software without managing servers, platforms, or infrastructure."
        }


def calculate_cost(compute, storage, bandwidth):
    compute_cost = compute * 5
    storage_cost = storage * 0.10
    bandwidth_cost = bandwidth * 0.05

    total = compute_cost + storage_cost + bandwidth_cost

    return {
        "compute_cost": round(compute_cost, 2),
        "storage_cost": round(storage_cost, 2),
        "bandwidth_cost": round(bandwidth_cost, 2),
        "monthly_total": round(total, 2),
        "currency": "USD",
        "note": "Illustrative estimate based on simplified assumptions, not an actual cloud provider quotation."
    }
