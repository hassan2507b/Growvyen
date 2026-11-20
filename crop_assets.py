import os
from PIL import Image

image_path = r"C:\Users\Qurban\.gemini\antigravity\brain\508b4d71-36e0-489d-807c-a8d76e19515b\.user_uploaded\media_1794586148663_9cade9e5.jpg"
img = Image.open(image_path)
width, height = img.size
print(f"Reference Image Size: {width}x{height}")

out_dir = r"public\images"
os.makedirs(out_dir, exist_ok=True)

# 1. Hero portrait with gold glowing ring
# In the image (954x1024), the hero portrait is on the right side:
# x roughly from 500 to 954, y from 20 to 320
hero_crop = img.crop((480, 20, 954, 320))
hero_crop.save(os.path.join(out_dir, "hero-portrait.png"))

# 2. About laptop mug image
# In the image, about section is roughly y: 320 to 460, x: 45 to 350
about_crop = img.crop((50, 320, 350, 460))
about_crop.save(os.path.join(out_dir, "about-laptop.png"))

# 3. Project 1: Real Estate Website
# y: 590 to 710, x: 220 to 375
proj1_crop = img.crop((220, 595, 375, 715))
proj1_crop.save(os.path.join(out_dir, "project-realestate.png"))

# 4. Project 2: Restaurant Website
proj2_crop = img.crop((385, 595, 540, 715))
proj2_crop.save(os.path.join(out_dir, "project-restaurant.png"))

# 5. Project 3: E-commerce Store
proj3_crop = img.crop((550, 595, 710, 715))
proj3_crop.save(os.path.join(out_dir, "project-ecommerce.png"))

# 6. Project 4: Clinic Website
proj4_crop = img.crop((720, 595, 880, 715))
proj4_crop.save(os.path.join(out_dir, "project-clinic.png"))

# 7. Sarah Johnson avatar
# y: 890 to 935, x: 235 to 270
avatar_crop = img.crop((232, 895, 268, 935))
avatar_crop.save(os.path.join(out_dir, "client-avatar.png"))

print("Cropped key reference assets successfully!")
