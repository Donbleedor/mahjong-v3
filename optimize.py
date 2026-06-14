import os
from PIL import Image

root = r'C:\Users\Administrator\Downloads\mahjong-v3'
assets = os.path.join(root, 'assets')

# === 1. Convert all PNGs to WebP ===
print('Converting PNG -> WebP...')
total_orig = 0
total_new = 0
count = 0
for dirpath, dirnames, filenames in os.walk(assets):
    for fn in filenames:
        if not fn.lower().endswith('.png'):
            continue
        png_path = os.path.join(dirpath, fn)
        webp_path = png_path[:-4] + '.webp'
        orig = os.path.getsize(png_path)
        total_orig += orig

        img = Image.open(png_path)
        if img.mode in ('RGBA', 'LA', 'P'):
            img.save(webp_path, 'WEBP', lossless=False, quality=90)
        else:
            img.save(webp_path, 'WEBP', quality=90)
        new = os.path.getsize(webp_path)
        total_new += new
        os.remove(png_path)
        count += 1
        print(f'  {count:2d}. {fn} ({orig//1024}KB -> {new//1024}KB, {((orig-new)/orig)*100:.0f}%)')

print(f'\n=== Summary ===')
print(f'Converted: {count} images')
print(f'Before: {total_orig//1024}KB, After: {total_new//1024}KB')
print(f'Saved: {(total_orig-total_new)//1024}KB ({(total_orig-total_new)/total_orig*100:.0f}%)')

# === 2. Update .png -> .webp references in JS/CSS ===
print('\nUpdating file references...')
for fn in ['data.js', 'effects.js', 'ui.js', 'style.css']:
    path = os.path.join(root, fn)
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    content = content.replace('.png', '.webp')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f'  Updated: {fn}')

# === 3. Final count ===
print('\nFinal check:')
remaining_png = 0
remaining_webp = 0
for dirpath, dirnames, filenames in os.walk(assets):
    for fn in filenames:
        if fn.lower().endswith('.png'):
            remaining_png += 1
        elif fn.lower().endswith('.webp'):
            remaining_webp += 1
print(f'  PNG: {remaining_png}, WebP: {remaining_webp}')
print('Done!')
