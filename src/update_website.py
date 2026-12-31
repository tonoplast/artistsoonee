#!/usr/bin/env python3
"""
Update the gallery from the Master folder and its spreadsheet.

Paintings.xlsx has one row per painting. Every row with "On website" set to yes
gets a smaller image and a thumbnail, and its caption goes into works.json.
Title, size and medium are only published when "Details checked" is yes.
"Crop %" is an optional left, top, right, bottom crop for photos with a visible border.
"Home page" holds the order on the home page, where 1 is the large first image.
The files in the Master folder are only read, never changed.
"""

import json
import shutil
import sys
from concurrent.futures import ProcessPoolExecutor
from functools import partial
from pathlib import Path
from tempfile import TemporaryDirectory

from openpyxl import load_workbook
from PIL import Image, ImageOps

MASTER = Path("E:/Work_Korea/Mom/Master")
SPREADSHEET = MASTER / "Paintings.xlsx"
SRC = Path(__file__).resolve().parent
GALLERY = SRC / "assets" / "images_gallery"
THUMBS = SRC / "assets" / "images_gallery_thumbs"
WORKS = SRC / "content" / "works.json"
COLUMNS = {
    "No.", "Year", "English title", "Korean title", "Size", "Medium", "On website",
    "Details checked", "File in Master", "Home page", "Crop %",
}

FULL_MAX = (1000, 1000)
THUMB_MAX = (560, 560)
EDGE_TRIM = (0.4,) * 4  # Percent cut from each side to remove thin scan lines.
Image.MAX_IMAGE_PIXELS = None  # Some scans are larger than Pillow's default limit.


def parse_crop(text):
    """Turn "1, 0.4, 2, 0.4" into four percentages: left, top, right, bottom."""
    if not text:
        return EDGE_TRIM
    crop = tuple(float(part) for part in text.split(","))
    if len(crop) != 4 or not all(0 <= part < 40 for part in crop):
        raise ValueError(text)
    return crop


def export_image(source, full_path, thumb_path, crop):
    """Write the website image and thumbnail. Returns the image size."""
    with Image.open(source) as img:
        # Decode large JPEGs at reduced scale, which is much faster.
        img.draft("RGB", (FULL_MAX[0] * 2, FULL_MAX[1] * 2))
        img = ImageOps.exif_transpose(img).convert("RGB")
    left, top, right, bottom = (part / 100 for part in crop)
    width, height = img.size
    img = img.crop((
        round(width * left), round(height * top),
        round(width * (1 - right)), round(height * (1 - bottom)),
    ))
    img.thumbnail(FULL_MAX, Image.LANCZOS)
    img.save(full_path, quality=85, optimize=True, progressive=True)
    size = img.size
    img.thumbnail(THUMB_MAX, Image.LANCZOS)
    img.save(thumb_path, quality=78, optimize=True, progressive=True)
    return size


def read_rows():
    """Return the spreadsheet rows as dictionaries of text, keyed by column heading."""
    sheet = load_workbook(SPREADSHEET, read_only=True, data_only=True)["Paintings"]
    headings, *rows = sheet.iter_rows(values_only=True)
    if missing := COLUMNS - set(headings):
        sys.exit(f"Nothing was changed. Missing columns: {', '.join(sorted(missing))}")
    return [
        {h: "" if v is None else str(v).strip() for h, v in zip(headings, row)}
        for row in rows
        if any(v not in (None, "") for v in row)
    ]


def find_problems(rows):
    problems = []
    seen = set()
    home_seen = set()
    for row in rows:
        label = f'No. {row["No."] or "missing"} ({row["File in Master"] or "no file"})'
        if not row["No."].isdecimal():
            problems.append(f"{label}: needs a whole number in No.")
        else:
            if int(row["No."]) in seen:
                problems.append(f"{label}: this No. is used twice")
            seen.add(int(row["No."]))
        if not (row["Year"].isdecimal() and len(row["Year"]) == 4):
            problems.append(f"{label}: needs a four-digit year")
        if not row["File in Master"] or not (MASTER / row["File in Master"]).is_file():
            problems.append(f"{label}: file not found in the Master folder")
        for column in ("On website", "Details checked"):
            if row[column].lower() not in ("yes", "no", ""):
                problems.append(f"{label}: {column} should be yes or no")
        try:
            parse_crop(row["Crop %"])
        except ValueError:
            problems.append(f"{label}: Crop % should be four numbers from 0 to 40, such as 1, 0.4, 2, 0.4")
        home = row["Home page"]
        if home:
            if not home.isdecimal() or int(home) < 1 or int(home) in home_seen:
                problems.append(f"{label}: Home page should be a number from 1, used only once")
            else:
                home_seen.add(int(home))
            if row["On website"].lower() != "yes":
                problems.append(f"{label}: is on the home page, so On website should be yes")
    if 1 not in home_seen:
        problems.append("No row has 1 in Home page, which is the large first image")
    return problems


def export_work(row, gallery, thumbs):
    name = f'{int(row["No."]):05d}.jpg'
    width, height = export_image(
        MASTER / row["File in Master"], gallery / name, thumbs / name, parse_crop(row["Crop %"])
    )
    work = {"name": name, "year": row["Year"], "width": width, "height": height}
    if row["Details checked"].lower() == "yes":
        english, korean = row["English title"], row["Korean title"]
        title = f"{english} ({korean})" if english and korean else english or korean
        details = {"title": title, "size": row["Size"], "medium": row["Medium"]}
        work.update({key: value for key, value in details.items() if value})
    if row["Home page"]:
        work["home"] = int(row["Home page"])
    return work


def main():
    rows = read_rows()
    problems = find_problems(rows)
    chosen = [row for row in rows if row["On website"].lower() == "yes"]
    if not chosen:
        problems.append('No row has "On website" set to yes')
    if problems:
        sys.exit("Nothing was changed. Please fix the spreadsheet:\n" + "\n".join(problems))

    # Everything is made in a temporary folder first, so a failure changes nothing.
    with TemporaryDirectory() as folder:
        gallery, thumbs = Path(folder, "gallery"), Path(folder, "thumbs")
        gallery.mkdir()
        thumbs.mkdir()
        with ProcessPoolExecutor(6) as pool:
            works = list(pool.map(partial(export_work, gallery=gallery, thumbs=thumbs), chosen))
        shutil.copytree(gallery, GALLERY, dirs_exist_ok=True)
        shutil.copytree(thumbs, THUMBS, dirs_exist_ok=True)
    works.sort(key=lambda work: (work["year"], work["name"]), reverse=True)
    WORKS.write_text(json.dumps(works, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    names = {work["name"] for work in works}
    for folder in (GALLERY, THUMBS):
        for path in folder.glob("*.jpg"):
            if path.name not in names:
                path.unlink()
    print(f"{len(works)} paintings on the website, {len(rows) - len(works)} kept off it.")

    listed = {(MASTER / row["File in Master"]).resolve() for row in rows}
    for path in sorted(MASTER.glob("*/*")):
        if path.resolve() not in listed:
            print(f"Not in the spreadsheet: {path.relative_to(MASTER)}")


if __name__ == "__main__":
    main()
