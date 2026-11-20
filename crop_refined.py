from PIL import Image

img = Image.open(r"C:\Users\Qurban\.gemini\antigravity\brain\508b4d71-36e0-489d-807c-a8d76e19515b\.user_uploaded\media_1794586148663_9cade9e5.jpg")

# Let's crop hero man specifically (just Hassan Qurban with the golden ring and his suit)
# x from ~520 to ~820, y from ~25 to ~315
hero_person = img.crop((510, 20, 830, 315))
hero_person.save("public/images/hassan-hero.png")

# Let's crop the dream-design-develop text if needed
slogan = img.crop((840, 90, 945, 220))
slogan.save("public/images/dream-design-develop.png")

# Let's crop the glowing laptop screen on the left of hero
hero_screen = img.crop((0, 70, 110, 270))
hero_screen.save("public/images/hero-screen.png")

# Let's crop the about section laptop mug
about_card_img = img.crop((55, 325, 360, 455))
about_card_img.save("public/images/about-desk.png")

# Let's check project images with higher precision
# In the original image:
# Projects row is around y=595 to 705
# Let's get each project preview card cleanly
p1 = img.crop((222, 595, 375, 700))
p1.save("public/images/project-1.png")

p2 = img.crop((385, 595, 545, 700))
p2.save("public/images/project-2.png")

p3 = img.crop((554, 595, 715, 700))
p3.save("public/images/project-3.png")

p4 = img.crop((724, 595, 885, 700))
p4.save("public/images/project-4.png")

print("Fine-tuned crops saved successfully")
