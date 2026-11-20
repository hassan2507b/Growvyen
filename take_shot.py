import subprocess
import os

edge_path = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
out_path = r"c:\Users\Qurban\Desktop\New folder\full_shot.png"

res = subprocess.run([
    edge_path,
    "--headless",
    f"--screenshot={out_path}",
    "--window-size=1200,3200",
    "--hide-scrollbars",
    "http://127.0.0.1:5173"
], capture_output=True, text=True)

print("Status:", os.path.exists(out_path))
if os.path.exists(out_path):
    print("Saved file size:", os.path.getsize(out_path))
