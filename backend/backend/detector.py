from collections import defaultdict
from datetime import time

def detect_brute_force(entries):
    failed_attempts = defaultdict(int)
    for entry in entries:
        if "Failed password" in entry["line"]:
            failed_attempts[entry["ip"]] += 1

    return [
        {"timestamp": str(entry["timestamp"],), "ip": entry["ip"], "reason": "Brute-force suspected"}
        for entry in entries if failed_attempts[entry["ip"]] >= 5
    ]

def detect_unusual_times(entries):
    suspicious = []
    for entry in entries:
        if entry["timestamp"].time() < time(6, 0) or entry["timestamp"].time() > time(23, 0):
            suspicious.append({
                "timestamp": str(entry["timestamp"]),
                "ip": entry["ip"],
                "reason": "Login at unusual hour"
            })
    return suspicious
