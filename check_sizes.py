from PIL import Image

m_img = Image.open("mobile_preview.png")
print("Mobile image size:", m_img.size)

d_img = Image.open("desktop_preview.png")
print("Desktop image size:", d_img.size)
