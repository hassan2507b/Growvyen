import os
from PIL import Image, ImageFilter

def upscale_image(src_path, dst_path, scale=2):
    if not os.path.exists(src_path):
        return
    img = Image.open(src_path)
    new_size = (int(img.width * scale), int(img.height * scale))
    # Lanczos high quality resampling
    upscaled = img.resize(new_size, Image.Resampling.LANCZOS)
    upscaled.save(dst_path, "PNG", quality=95)

images_to_upscale = [
    "hassan-hero.png",
    "hero-portrait.png",
    "about-laptop.png",
    "about-desk.png",
    "project-realestate.png",
    "project-restaurant.png",
    "project-ecommerce.png",
    "project-clinic.png",
    "client-avatar.png",
    "dream-design-develop.png"
]

for img_name in images_to_upscale:
    p = os.path.join("public/images", img_name)
    upscale_image(p, p, scale=2)

print("Upscaled assets with Lanczos resampling!")
