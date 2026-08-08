import math
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630

BG = (35, 31, 32)          # matches logo background
BG_BOTTOM = (20, 17, 18)
CREAM = (250, 247, 242)
AMBER = (217, 120, 46)
GRAY = (190, 183, 175)

FONT_DIR = "/System/Library/Fonts/Supplemental/"


def font(name, size):
    return ImageFont.truetype(FONT_DIR + name, size)


img = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(img)

for y in range(H):
    t = y / H
    r = int(BG[0] + (BG_BOTTOM[0] - BG[0]) * t)
    g = int(BG[1] + (BG_BOTTOM[1] - BG[1]) * t)
    b = int(BG[2] + (BG_BOTTOM[2] - BG[2]) * t)
    draw.line([(0, y), (W, y)], fill=(r, g, b))

draw.rectangle([0, H - 14, W, H], fill=AMBER)

# logo on the left
logo = Image.open("public/logo.jpg").convert("RGB")
logo_size = 380
logo = logo.resize((logo_size, logo_size), Image.LANCZOS)
img.paste(logo, (60, (H - logo_size) // 2 - 10))

title_font = font("Arial Bold.ttf", 56)
sub_font = font("Arial.ttf", 30)
tag_font = font("Arial Bold.ttf", 28)

tx = 500
draw.text((tx, 148), "TA Handyman", font=title_font, fill=CREAM)


def star(center_x, center_y, r_outer, fill):
    r_inner = r_outer * 0.42
    points = []
    for i in range(10):
        angle = math.pi / 2 + i * math.pi / 5
        r = r_outer if i % 2 == 0 else r_inner
        points.append((center_x + r * math.cos(angle), center_y - r * math.sin(angle)))
    draw.polygon(points, fill=fill)


star_y = 236
for i in range(5):
    star(tx + 18 + i * 40, star_y, 16, AMBER)
draw.text((tx + 220, star_y - 18), "5.0  (49 Google Reviews)", font=sub_font, fill=AMBER)

draw.text((tx, 284), "Gutter Cleaning · Power Washing", font=sub_font, fill=CREAM)
draw.text((tx, 324), "Junk Removal · Handyman Services", font=sub_font, fill=CREAM)
draw.text((tx, 372), "Dublin & Greater Columbus, OH", font=sub_font, fill=GRAY)

draw.text((tx, 434), "Call or Text (614) 813-6337", font=tag_font, fill=CREAM)

img.save("public/og-image.png")
print("wrote public/og-image.png", img.size)
