import urllib.request
import os

images = {
    "project-realestate-hd.jpg": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80",
    "project-restaurant-hd.jpg": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80",
    "project-ecommerce-hd.jpg": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    "project-clinic-hd.jpg": "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80",
    "about-workspace-hd.jpg": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80",
    "sarah-johnson-hd.jpg": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80"
}

headers = {'User-Agent': 'Mozilla/5.0'}
for fname, url in images.items():
    p = os.path.join("public/images", fname)
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as resp, open(p, 'wb') as f:
            f.write(resp.read())
        print(f"Downloaded {fname} ({os.path.getsize(p)} bytes)")
    except Exception as e:
        print(f"Failed to download {fname}: {e}")
