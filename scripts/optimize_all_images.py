import os
import shutil
from PIL import Image, ImageOps, ImageFilter, ImageEnhance

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_IMAGES = os.path.join(BASE_DIR, 'public', 'images')
BACKUP_DIR = os.path.join(BASE_DIR, '_backup_raw_images')
DATA_DIR = os.path.join(BASE_DIR, 'Data Sangkuliman')

def enhance_and_save_webp(src_path, dest_webp_path, max_dim=1440, quality=85, is_infographic=False):
    os.makedirs(os.path.dirname(dest_webp_path), exist_ok=True)
    with Image.open(src_path) as img:
        img = ImageOps.exif_transpose(img)
        
        w, h = img.size
        if max(w, h) > max_dim:
            if w > h:
                new_w = max_dim
                new_h = int(h * (max_dim / w))
            else:
                new_h = max_dim
                new_w = int(w * (max_dim / h))
            img_resized = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
        elif max(w, h) < 800 and not is_infographic:
            # Upscale tiny images slightly with Lanczos so they render crisply
            scale = min(1.5, 960 / max(w, h))
            new_w = int(w * scale)
            new_h = int(h * scale)
            img_resized = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
        else:
            img_resized = img.copy()

        # Check alpha
        has_alpha = False
        if img_resized.mode in ('RGBA', 'LA') or (img_resized.mode == 'P' and 'transparency' in img_resized.info):
            im_rgba = img_resized.convert('RGBA')
            if im_rgba.getextrema()[3][0] < 255:
                has_alpha = True

        work_img = img_resized.convert('RGBA' if has_alpha else 'RGB')

        if not has_alpha:
            # Subtle contrast, color & unsharp mask enhancement to keep details crisp & sharp
            work_img = ImageEnhance.Contrast(work_img).enhance(1.04)
            work_img = ImageEnhance.Color(work_img).enhance(1.04)
            sharpen_percent = 135 if is_infographic else 118
            work_img = work_img.filter(ImageFilter.UnsharpMask(radius=1.1, percent=sharpen_percent, threshold=2))

        work_img.save(dest_webp_path, format='WEBP', quality=quality, method=6)
        return os.path.getsize(dest_webp_path)

def process_data_sangkuliman():
    print("=== Processing & Enhancing Data Sangkuliman Images ===")
    
    # 1. TRANSPORTASI
    trans_src = os.path.join(DATA_DIR, 'DWS TRANSPORTASI', 'DWS TRANSPORTASI')
    trans_dst = os.path.join(PUBLIC_IMAGES, 'transportasi')
    trans_map = {
        'WhatsApp Image 2026-11-16 at 12.47.43 (1).jpeg': ('infografis-susur.webp', 1920, 92, True),
        'Kapal Verry Penyeberangan.jpeg': ('feri-penyeberangan.webp', 1440, 86, False),
        'Kapal Verry.jpeg': ('kapal-feri.webp', 1440, 86, False),
        'Long Bout.jpeg': ('long-boat.webp', 1600, 86, False),
        'Long Bout.jpg': ('long-boat-penumpang.webp', 1440, 86, False),
        'Perahu- Gubang.jpg': ('perahu-gubang.webp', 1600, 85, False),
        'Perahu.jpg': ('perahu-wisata.webp', 1440, 86, False),
        'IMG_20240829_073132.jpg': ('aktivitas-perahu-1.webp', 1440, 85, False),
        'IMG_20240829_073348.jpg': ('aktivitas-perahu-2.webp', 1600, 85, False),
        'IMG_20240829_073406.jpg': ('aktivitas-perahu-3.webp', 1440, 85, False),
        'IMG_20240829_073425.jpg': ('aktivitas-perahu-4.webp', 1440, 85, False),
    }
    for src_name, (dst_name, max_d, qual, is_info) in trans_map.items():
        s_path = os.path.join(trans_src, src_name)
        d_path = os.path.join(trans_dst, dst_name)
        if os.path.exists(s_path):
            sz = enhance_and_save_webp(s_path, d_path, max_d, qual, is_info)
            print(f"  [Transportasi] {src_name} -> {dst_name} ({sz/1024:.1f} KB)")
    # Copy cover for transportasi
    if os.path.exists(os.path.join(trans_dst, 'aktivitas-perahu-2.webp')):
        shutil.copy2(os.path.join(trans_dst, 'aktivitas-perahu-2.webp'), os.path.join(trans_dst, 'cover.webp'))

    # 2. HOMESTAY
    home_src = os.path.join(DATA_DIR, 'DWS HOMESTAY', 'DWS HOMESTAY')
    home_dst = os.path.join(PUBLIC_IMAGES, 'homestay')
    home_map = {
        'Homestay BMT  Buah Belimbing Tunjuk.jpeg': 'belimbing-tunjuk-1.webp',
        'Homesaty Buah Ceremeai.jpeg': 'cermai-1.webp',
        'Homesaty Buah Mangga Golek.jpeg': 'mangga-golek-1.webp',
        'Homestay Buah Kelengkeng.jpeg': 'kelengkeng-1.webp',
        'Homesaty Buah Belimbing.jpeg': 'belimbing-1.webp',
        'Homesaty Buah Langsat.jpg': 'langsat-1.webp',
        'Homestay Buah Mangga.jpeg': 'mangga-1.webp',
        'Homestay Mangga.jpg': 'mangga-2.webp',
        'Homestay Buah Kuini.jpeg': 'kuini-1.webp',
        'Homestay Kuini.jpg': 'kuini-2.webp',
        'Homestay Kelapa.jpg': 'kelapa-1.webp',
        'Homestay Koyakan.jpg': 'koyakan-1.webp',
        'Homestay Buah Rambutan.jpeg': 'rambutan-1.webp',
        'Homestay Bauh Rambutan.jpg': 'rambutan-2.webp',
        'Homestay Buah Naga.jpeg': 'naga-1.webp',
        'Homestay Buah Saho.jpeg': 'sauwo-1.webp',
        'IMG_20240822_113148.jpg': 'interior-ruang-tamu-1.webp',
        'IMG_20240822_113251.jpg': 'interior-ruang-tamu-2.webp',
        'IMG_20240822_113332.jpg': 'interior-ruang-makan.webp',
        'IMG_20240822_113336.jpg': 'interior-dapur-toilet.webp',
    }
    for src_name, dst_name in home_map.items():
        s_path = os.path.join(home_src, src_name)
        d_path = os.path.join(home_dst, dst_name)
        if os.path.exists(s_path):
            sz = enhance_and_save_webp(s_path, d_path, 1440, 85, False)
            print(f"  [Homestay] {src_name} -> {dst_name} ({sz/1024:.1f} KB)")
    if os.path.exists(os.path.join(home_dst, 'kelapa-1.webp')):
        shutil.copy2(os.path.join(home_dst, 'kelapa-1.webp'), os.path.join(home_dst, 'cover.webp'))

    # 3. KULINER
    kul_src = os.path.join(DATA_DIR, 'DWS KULINER', 'DWS KULINER')
    kul_dst = os.path.join(PUBLIC_IMAGES, 'kuliner')
    kul_map = {
        'Iwak Basumap.jpg': 'iwak-basumap.webp',
        'FB_IMG_1760658030428.jpg': 'iwak-basumap-2.webp',
        'FB_IMG_1760658020971.jpg': 'iwak-basumap-3.webp',
        'FB_IMG_1754787133463.jpg': 'iwak-basumap-4.webp',
        'kikicak.jpg': 'kikicak.webp',
        'kalalapon.jpg': 'kalalapon.webp',
        'Kue Sampret.jpg': 'sampret.webp',
        'Kue Cincin.jpg': 'cincin.webp',
        'IMG_20250114_001145.jpg': 'cincin-2.webp',
        'Kerupuk Haruan.jpg': 'kerupuk-haruan.webp',
        'Kerupuk Belida.jpg': 'kerupuk-belida.webp',
        'IMG_20250409_123015.jpg': 'umkm-kerupuk-kue.webp',
        'Kopi BMT.jpg': 'kopi-bmt.webp',
        'IMG_20250213_215750.jpg': 'kopi-bmt-menu.webp',
        'Air Kelapa dan Kelapa Jel.jpg': 'buah-nyiur.webp',
        'IMG_20250114_001226.jpg': 'buah-nyiur-2.webp',
        'Madu Kelulut 1 litter.jpg': 'madu-kelulut.webp',
        'madu kelulut 400 ml.jpg': 'madu-kelulut-400ml.webp',
        'Madu Kelulut 100 ml.jpg': 'madu-kelulut-100ml.webp',
        'Madu Kelulut 100ml.jpg': 'madu-kelulut-botol.webp',
        'madu kelulut 50 ml.jpg': 'madu-kelulut-50ml.webp',
        'IMG_20250409_123047.jpg': 'madu-kelulut-panen.webp',
        'FB_IMG_1740372183730.jpg': 'madu-kelulut-poster.webp',
        'FB_IMG_1740372177009.jpg': 'madu-kelulut-manfaat.webp',
        'FB_IMG_1760099396050.jpg': 'madu-kelulut-jajaran.webp',
    }
    for src_name, dst_name in kul_map.items():
        s_path = os.path.join(kul_src, src_name)
        d_path = os.path.join(kul_dst, dst_name)
        if os.path.exists(s_path):
            is_info = 'manfaat' in dst_name or 'poster' in dst_name or 'menu' in dst_name
            sz = enhance_and_save_webp(s_path, d_path, 1440, 88 if is_info else 85, is_info)
            print(f"  [Kuliner] {src_name} -> {dst_name} ({sz/1024:.1f} KB)")
    if os.path.exists(os.path.join(kul_dst, 'kerupuk-haruan.webp')):
        shutil.copy2(os.path.join(kul_dst, 'kerupuk-haruan.webp'), os.path.join(kul_dst, 'kerupuk-ikan.webp'))
    if os.path.exists(os.path.join(kul_dst, 'iwak-basumap.webp')):
        shutil.copy2(os.path.join(kul_dst, 'iwak-basumap.webp'), os.path.join(kul_dst, 'cover.webp'))

def re_enhance_existing_from_backup():
    if not os.path.exists(BACKUP_DIR):
        print("No backup dir found, skipping re-enhancement of existing folders.")
        return
    print("\n=== Enhancing Existing Destination Images from Raw Backup ===")
    count = 0
    for root, dirs, files in os.walk(BACKUP_DIR):
        for f in files:
            ext = os.path.splitext(f)[1].lower()
            if ext in ('.jpg', '.jpeg', '.png'):
                src_path = os.path.join(root, f)
                rel_dir = os.path.relpath(root, BACKUP_DIR)
                base_name = os.path.splitext(f)[0]
                dest_dir = os.path.join(PUBLIC_IMAGES, rel_dir)
                dest_webp = os.path.join(dest_dir, f"{base_name}.webp")
                is_hero_or_cover = 'hero' in rel_dir.lower() or 'cover' in f.lower()
                max_dim = 1920 if is_hero_or_cover else 1440
                sz = enhance_and_save_webp(src_path, dest_webp, max_dim, 85, False)
                count += 1
    # Refresh aliases
    hero_orig = os.path.join(PUBLIC_IMAGES, 'hero', 'Desa Sangkuliman 1 hero page.webp')
    if os.path.exists(hero_orig):
        shutil.copy2(hero_orig, os.path.join(PUBLIC_IMAGES, 'hero', 'cover.webp'))
    b_cov2 = os.path.join(PUBLIC_IMAGES, 'bekantan', 'bekantancover2.webp')
    if os.path.exists(b_cov2):
        shutil.copy2(b_cov2, os.path.join(PUBLIC_IMAGES, 'bekantan', 'cover.webp'))
    p_cov = os.path.join(PUBLIC_IMAGES, 'pemukiman-1990', 'coverpemukiman.webp')
    if os.path.exists(p_cov):
        shutil.copy2(p_cov, os.path.join(PUBLIC_IMAGES, 'pemukiman-1990', 'cover.webp'))
    print(f"Enhanced {count} destination images from raw backup into sharp WebP.")

def cleanup_old_non_webp():
    # Remove old redundant .png / .jpg / .JPG duplicates in public/images where .webp exists
    removed = 0
    saved_bytes = 0
    for root, dirs, files in os.walk(PUBLIC_IMAGES):
        for f in files:
            ext = os.path.splitext(f)[1].lower()
            if ext in ('.jpg', '.jpeg', '.png'):
                base = os.path.splitext(f)[0]
                webp_equiv = os.path.join(root, f"{base}.webp")
                if os.path.exists(webp_equiv):
                    p = os.path.join(root, f)
                    saved_bytes += os.path.getsize(p)
                    os.remove(p)
                    removed += 1
    print(f"Cleaned up {removed} legacy JPG/PNG files ({saved_bytes/(1024*1024):.2f} MB freed). All images are now pure WebP!")

if __name__ == '__main__':
    process_data_sangkuliman()
    re_enhance_existing_from_backup()
    cleanup_old_non_webp()
