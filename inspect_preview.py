from PIL import Image

img = Image.open("full_shot.png")
width, height = img.size

# Let's save a visual comparison thumbnail
thumb = img.resize((int(width * 0.4), int(height * 0.4)), Image.Resampling.LANCZOS)
thumb.save(r"C:\Users\Qurban\.gemini\antigravity\brain\508b4d71-36e0-489d-807c-a8d76e19515b\preview_thumb.png")

print("Created preview_thumb.png successfully!")
