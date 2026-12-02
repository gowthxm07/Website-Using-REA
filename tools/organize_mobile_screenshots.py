import shutil
import os

base = r"C:\Users\gowth\.gemini\antigravity\brain\239379b6-ead0-4fdf-93ca-65ae1c532bf1\.system_generated\steps"
dest = r"d:\Marriage\screenshots"

mobile_mapping = {
    "164": "mobile_01_opening.jpg",
    "166": "mobile_02_invitation.jpg",
    "168": "mobile_03_couple.jpg",
    "170": "mobile_04_celebration.jpg",
    "172": "mobile_05_datetime.jpg",
    "174": "mobile_06_venue.jpg",
    "176": "mobile_07_families.jpg",
    "178": "mobile_08_calendar.jpg"
}

for step, filename in mobile_mapping.items():
    src_file = os.path.join(base, step, "media_0.jpg")
    dst_file = os.path.join(dest, filename)
    if os.path.exists(src_file):
        shutil.copyfile(src_file, dst_file)
        print(f"Copied {step} -> {filename} ({os.path.getsize(dst_file)} bytes)")
    else:
        print(f"Warning: {src_file} does not exist")
