import shutil
import os

base = r"C:\Users\gowth\.gemini\antigravity\brain\239379b6-ead0-4fdf-93ca-65ae1c532bf1\.system_generated\steps"
dest = r"d:\Marriage\screenshots"
os.makedirs(dest, exist_ok=True)

mapping = {
    "104": "desktop_00_viewport.jpg",
    "114": "desktop_fullpage.jpg",
    "116": "desktop_01_opening.jpg",
    "118": "desktop_02_invitation.jpg",
    "120": "desktop_03_couple.jpg",
    "122": "desktop_04_celebration.jpg",
    "124": "desktop_05_datetime.jpg",
    "126": "desktop_06_venue.jpg",
    "128": "desktop_07_families.jpg",
    "130": "desktop_08_calendar.jpg",
    "134": "desktop_02_tamil_expanded.jpg",
    "138": "desktop_lightbox_modal.jpg",
    "148": "mobile_fullpage.jpg",
    "152": "mobile_nav_drawer.jpg",
}

for step, filename in mapping.items():
    src_file = os.path.join(base, step, "media_0.jpg")
    dst_file = os.path.join(dest, filename)
    if os.path.exists(src_file):
        shutil.copyfile(src_file, dst_file)
        print(f"Copied {step} -> {filename} ({os.path.getsize(dst_file)} bytes)")
    else:
        print(f"Warning: {src_file} does not exist")
