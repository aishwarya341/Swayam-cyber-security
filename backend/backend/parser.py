import re
from datetime import datetime

def parse_logs(log_data: str):
    entries = []
    for line in log_data.splitlines():
        if "Failed password" in line or "Accepted password" in line:
            match = re.search(r'(\w{3} \d+ \d+:\d+:\d+).*?from (\d+\.\d+\.\d+\.\d+)', line)
            if match:
                timestamp_str = match.group(1)
                ip = match.group(2)
                timestamp = datetime.strptime(timestamp_str, "%b %d %H:%M:%S")
                entries.append({"timestamp": timestamp, "ip": ip, "line": line})
    return entries