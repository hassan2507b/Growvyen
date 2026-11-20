import subprocess
import os
import time

edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
out_dir = r"c:\Users\Qurban\Desktop\New folder"

# Capture standard desktop preview
subprocess.run([
    edge_path,
    "--headless",
    f"--screenshot={os.path.join(out_dir, 'desktop_preview.png')}",
    "--window-size=1440,3800",
    "--hide-scrollbars",
    "http://127.0.0.1:5173"
], capture_output=True, text=True)

# Capture mobile preview
subprocess.run([
    edge_path,
    "--headless",
    f"--screenshot={os.path.join(out_dir, 'mobile_preview.png')}",
    "--window-size=390,4600",
    "--hide-scrollbars",
    "http://127.0.0.1:5173"
], capture_output=True, text=True)

print("Screenshots captured successfully!")
