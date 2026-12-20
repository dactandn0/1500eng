# -*- coding: utf-8 -*-
"""Quet media/images/ (*.png, *.jpg, *.jpeg, *.gif, *.webp, *.bmp)
-> tu dong dong bo vao IMG_DATA trong media/media_data.js.

Cau truc IMG_DATA:
    [
        { category: 'Shape', data: [ { title, src }, ... ] },
        ...
    ]

- File moi -> them { title (tu ten file), src (ten file) } vao nhom --category
  (mac dinh: 'Khác'; tu tao nhom neu chua co).
- File da xoa -> go entry local tuong ung (giu nguyen category cua nhom).
- Entry remote (http/data:) luon giu. Title + category sua tay duoc giu nguyen.

Chay: python media/sync_media_images.py
      python media/sync_media_images.py --category "Cat Eye"
"""
import argparse
import io
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
IMG_DIR = os.path.join(HERE, 'images')
DATA_JS = os.path.join(HERE, 'media_data.js')
EXTS = ('.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp')

GROUP_RE = re.compile(
    r"\{\s*category\s*:\s*'((?:[^'\\]|\\.)*)'\s*,\s*data\s*:\s*\[(.*?)\]\s*,?\s*\}",
    re.S)
ENTRY_RE = re.compile(
    r"\{\s*title\s*:\s*'((?:[^'\\]|\\.)*)'\s*,\s*src\s*:\s*'((?:[^'\\]|\\.)*)'\s*\}")


def unesc(s):
    return re.sub(r'\\(.)', r'\1', s)


def esc(s):
    return s.replace('\\', '\\\\').replace("'", "\\'")


def auto_title(stem):
    return re.sub(r'[_-]+', ' ', stem).strip()


def parse_entries(block):
    return [(unesc(m.group(1)), unesc(m.group(2)))
            for m in ENTRY_RE.finditer(block)]


def main():
    ap = argparse.ArgumentParser(description='Dong bo media/images -> IMG_DATA (media/media_data.js)')
    ap.add_argument('--category', default='Khác',
                    help="category cho anh moi them (mac dinh: 'Khác')")
    a = ap.parse_args()

    if not os.path.isdir(IMG_DIR):
        print('Khong co thu muc: %s' % IMG_DIR)
        return 1

    files = sorted(f for f in os.listdir(IMG_DIR)
                   if os.path.isfile(os.path.join(IMG_DIR, f))
                   and f.lower().endswith(EXTS))
    print('Anh trong media/images: %d' % len(files))
    with io.open(DATA_JS, encoding='utf-8', newline='') as f:
        src = f.read()
    m = re.search(r'const IMG_DATA = \[(.*?)\];', src, re.S)
    if not m:
        print('Khong tim thay IMG_DATA trong media_data.js.')
        return 1

    body = m.group(1)
    groups = [[unesc(gm.group(1)), parse_entries(gm.group(2))]
              for gm in GROUP_RE.finditer(body)]
    if not groups:
        # Tuong thich file cu dang phang: { title, src, category? }
        old = parse_entries(body)
        if old:
            groups = [['Khác', old]]

    keep_groups = []
    seen_files = set()
    for cat, entries in groups:
        kept = []
        for title, sref in entries:
            if sref.startswith(('http', 'data:')):
                kept.append((title, sref))
                continue
            name = sref.split('/')[-1]
            if name in files:
                kept.append((title, name if '/' not in sref else sref))
                seen_files.add(name)
            else:
                print('  - go (mat file): %s' % sref)
        if kept:
            keep_groups.append([cat, kept])

    new_items = []
    for f in files:
        if f not in seen_files:
            stem = os.path.splitext(f)[0]
            new_items.append((auto_title(stem), f))
            seen_files.add(f)
            print('  + them: %s' % f)
    if new_items:
        for g in keep_groups:
            if g[0] == a.category:
                g[1].extend(new_items)
                break
        else:
            keep_groups.append([a.category, new_items])

    lines = []
    total = 0
    for cat, entries in keep_groups:
        total += len(entries)
        lines.append('\t{')
        lines.append("\t\tcategory: '%s'," % esc(cat))
        lines.append('\t\tdata: [')
        for t, s in entries:
            lines.append("\t\t\t{ title: '%s', src: '%s' }," % (esc(t), esc(s)))
        lines.append('\t\t]')
        lines.append('\t},')
    out_body = '\n'.join(lines)
    new_src = src[:m.start(1)] + ('\n' + out_body + '\n' if out_body else '\n') + src[m.end(1):]
    with io.open(DATA_JS, 'w', encoding='utf-8', newline='') as f:
        f.write(new_src)
    print('OK: IMG_DATA hien co %d muc / %d nhom (them moi %d).'
          % (total, len(keep_groups), len(new_items)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
