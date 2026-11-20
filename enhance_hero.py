import os
from PIL import Image, ImageEnhance, ImageFilter

p = "public/images/hassan-hero.png"
if os.path.exists(p):
    img = Image.open(p).convert("RGBA")
    
    # Let's sharpen slightly and enhance color contrast
    enh_sharp = ImageEnhance.Sharpness(img)
    img_sharp = enh_sharp.enhance(1.4)
    
    enh_contrast = ImageEnhance.Contrast(img_sharp)
    img_contrast = enh_contrast.enhance(1.1)
    
    enh_color = ImageEnhance.Color(img_contrast)
    img_final = enh_color.enhance(1.08)
    
    img_final.save("public/images/hassan-hero-hd.png", "PNG")
    print("Created public/images/hassan-hero-hd.png")
