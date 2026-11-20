import os
from PIL import Image

src = r"C:\Users\Qurban\.gemini\antigravity\brain\508b4d71-36e0-489d-807c-a8d76e19515b\.user_uploaded\media_1794758179679_4dd840fc.jpg"
img = Image.open(src)
print("Logo image size:", img.size)

# Save to public/images/logo.png
out_logo = "public/images/logo.png"
img.save(out_logo, "PNG")

# Also create a circular/cropped version if needed, or clean square version for navbar/favicon
# The panther and gold ring is centered roughly in the image
width, height = img.size
# Let's crop centered square around the panther and glowing ring
min_dim = min(width, height)
left = (width - min_dim) // 2
top = (height - min_dim) // 2
square_crop = img.crop((left, top, left + min_dim, top + min_dim))

# Save square version
square_crop.save("public/images/logo-square.png", "PNG")

# Save a high-quality icon for navbar (e.g. 128x128)
nav_logo = square_crop.resize((128, 128), Image.Resampling.LANCZOS)
nav_logo.save("public/images/logo-nav.png", "PNG")

# Also update favicon in public
favicon = square_crop.resize((64, 64), Image.Resampling.LANCZOS)
favicon.save("public/favicon.png", "PNG")

print("Logo processed and saved to public/images successfully!")
