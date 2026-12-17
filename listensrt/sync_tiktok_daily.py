#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
sync_tiktok_daily.py - tu dong cho TiktokListen/data/I_speak_english_daily:
  1. Quet .mp3 chua co .srt (hoac .srt rong) -> goi sync_watch.py
     (--transcribe-only) de faster-whisper tao .srt tieng Anh.
  2. Dich EN -> VI (Google translate endpoint, fallback MyMemory).
  3. Dung srt2js.py tao entry va chen vao vung AUTO-SYNC cua
     ebooks/TiktokListen/lst_data_tiktok.js (giu nguyen entry cu; file da co
     trong data thi khong tao lai).

Chay (khong can tham so):
    python listensrt/sync_tiktok_daily.py
"""
import argparse
import os
import re
import subprocess
import sys
import time

try:
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')
except Exception:
    pass

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import srt2js  # noqa: E402
import sync_watch  # noqa: E402

DEFAULT_DIR = os.path.join(ROOT, 'ebooks', 'TiktokListen', 'data', 'I_speak_english_daily')
DEFAULT_DATA_JS = os.path.join(ROOT, 'ebooks', 'TiktokListen', 'lst_data_tiktok.js')
ENTRY_RE = re.compile(r"\t\{\n\t\tid: '((?:[^'\\]|\\.)*)',.*?\n\t\},", re.S)
_SESSION = None
_VI_CACHE = {}
_MM = None


def _session():
    global _SESSION
    if _SESSION is None:
        import requests
        _SESSION = requests.Session()
    return _SESSION


def translate_google(text):
    """Dich 1 cau EN -> VI qua endpoint free cua Google; '' neu that bai."""
    params = {
        'client': 'gtx',
        'sl': 'en',
        'tl': 'vi',
        'dt': 't',
        'q': text,
    }
    for attempt in range(4):
        try:
            r = _session().get('https://translate.googleapis.com/translate_a/single',
                               params=params, timeout=20)
            if r.status_code == 200:
                data = r.json()
                parts = []
                for seg in (data[0] or []):
                    if seg and seg[0]:
                        parts.append(seg[0])
                out = ''.join(parts).strip()
                if out:
                    return out
            elif r.status_code in (429, 500, 502, 503, 504):
                time.sleep(1.0 * (attempt + 1))
                continue
        except Exception:
            pass
        time.sleep(0.6 * (attempt + 1))
    return ''


def translate_mymemory(text):
    global _MM
    try:
        if _MM is None:
            from deep_translator import MyMemoryTranslator
            _MM = MyMemoryTranslator(source='english us', target='vietnamese')
        for _ in range(2):
            try:
                got = _MM.translate(text)
                if got and 'QUERY LENGTH LIMIT' not in got and 'INVALID' not in got.upper():
                    return got.strip()
            except Exception:
                pass
            time.sleep(0.5)
    except Exception:
        pass
    return ''


def translate_text(text):
    key = str(text or '').strip()
    if not key:
        return ''
    if key in _VI_CACHE:
        return _VI_CACHE[key]
    out = translate_google(key)
    if not out:
        out = translate_mymemory(key)
    _VI_CACHE[key] = out
    time.sleep(0.2)  # Google ~5 req/s
    return out


def translate_all(texts):
    out = []
    bad = 0
    for t in texts:
        v = translate_text(t)
        if not v:
            bad += 1
        out.append(v)
    return out, bad


def has_valid_srt(path):
    if not os.path.exists(path):
        return False
    try:
        return bool(srt2js.parse_srt(path))
    except Exception:
        return False


def block_id(block):
    m = re.match(r"\t\{\n\t\tid: '((?:[^'\\]|\\.)*)',", block)
    return sync_watch._js_unescape(m.group(1)) if m else ''


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--dir', default=DEFAULT_DIR, help='folder chua .mp3 (mac dinh I_speak_english_daily)')
    ap.add_argument('--data-js', default=DEFAULT_DATA_JS, help='file data JS dich (mac dinh lst_data_tiktok.js)')
    ap.add_argument('--model', default='base', help='faster-whisper model (mac dinh base)')
    ap.add_argument('--no-translate', action='store_true', help='khong dich VI, de vi rong')
    ap.add_argument('--skip-transcribe', action='store_true', help='chi dung .srt co san, khong transcribe')
    a = ap.parse_args()

    folder = os.path.abspath(a.dir)
    data_js = os.path.abspath(a.data_js)
    if not os.path.isdir(folder):
        sys.exit('❌ Khong co thu muc: %s' % folder)
    if not os.path.exists(data_js):
        sys.exit('❌ Khong co file data: %s' % data_js)

    files = sorted([f for f in os.listdir(folder) if f.lower().endswith('.mp3')],
                   key=sync_watch.natural_key)
    if not files:
        print('ℹ Khong co .mp3 trong %s' % folder)
        return

    missing = []
    for fn in files:
        stem = os.path.splitext(fn)[0]
        if not has_valid_srt(os.path.join(folder, stem + '.srt')):
            missing.append(fn)

    if missing:
        if a.skip_transcribe:
            print('⚠ Thieu .srt (dang bo qua transcribe): %s' % ', '.join(missing))
        else:
            print('📄 %d file thieu .srt -> chay sync_watch.py: %s'
                  % (len(missing), ', '.join(missing)))
            cmd = [sys.executable, os.path.join(HERE, 'sync_watch.py'),
                   '--transcribe-only', '--media-dir', folder, '--model', a.model]
            res = subprocess.run(cmd)
            if res.returncode != 0:
                sys.exit('❌ sync_watch.py loi (exit %d)' % res.returncode)
            still = []
            for fn in files:
                stem = os.path.splitext(fn)[0]
                if not has_valid_srt(os.path.join(folder, stem + '.srt')):
                    still.append(fn)
            if still:
                sys.exit('❌ Van chua co .srt: %s' % ', '.join(still))

    raw = open(data_js, 'rb').read()
    has_bom = raw.startswith(b'\xef\xbb\xbf')
    text = raw.decode('utf-8-sig')
    eol = '\r\n' if '\r\n' in text else '\n'
    content = text.replace('\r\n', '\n').replace('\r', '\n')

    i_start = content.find(sync_watch.START_MARK)
    i_end = content.find(sync_watch.END_MARK, i_start + 1) if i_start >= 0 else -1
    if i_start < 0 or i_end < 0:
        sys.exit('❌ Khong tim thay vung AUTO-SYNC trong %s' % data_js)
    i_end += len(sync_watch.END_MARK)
    region = content[i_start:i_end]
    blocks = [m.group(0) for m in ENTRY_RE.finditer(region)]

    stems = [os.path.splitext(fn)[0] for fn in files]
    target_ids = set(stems)
    existing = {}
    target_indices = []
    for idx, b in enumerate(blocks):
        bid = block_id(b)
        if bid in target_ids:
            existing[bid] = b
            target_indices.append(idx)

    new_target = []
    added = 0
    for fn in files:
        stem = os.path.splitext(fn)[0]
        if stem in existing:
            new_target.append(existing[stem])
            print('📌 %s: da co trong data -> giu nguyen' % stem)
            continue
        srt_path = os.path.join(folder, stem + '.srt')
        cues = srt2js.parse_srt(srt_path)
        if not cues:
            sys.exit('❌ .srt rong/khong doc duoc: %s' % srt_path)
        if a.no_translate:
            vi_list = [''] * len(cues)
            bad = 0
        else:
            print('🌐 Dich VI: %s (%d cau)...' % (stem, len(cues)))
            vi_list, bad = translate_all([t for _, _, t in cues])
            if bad:
                print('   ⚠ %d/%d cau dich loi -> de vi rong' % (bad, len(cues)))
        src_rel = os.path.relpath(os.path.join(folder, fn), ROOT).replace(os.sep, '/')
        title = sync_watch.stem_title(stem)
        new_target.append(srt2js.entry_block(stem, title, cues, vi_list,
                                             typ='file', src=src_rel, bignored=0))
        added += 1
        print('   ✅ Them vao data: %s (%d dong)' % (stem, len(cues)))

    if target_indices:
        insert_at = min(target_indices)
        remove = set(target_indices)
        rest = [b for idx, b in enumerate(blocks) if idx not in remove]
        new_blocks = rest[:insert_at] + new_target + rest[insert_at:]
    else:
        new_blocks = blocks + new_target

    new_region = sync_watch.START_MARK + '\n' + '\n'.join(new_blocks) + '\n' + sync_watch.END_MARK
    new_content = content[:i_start] + new_region + content[i_end:]
    out_bytes = (b'\xef\xbb\xbf' if has_bom else b'') + new_content.replace('\n', eol).encode('utf-8')
    if out_bytes != raw:
        open(data_js, 'wb').write(out_bytes)
    print('✅ Xong: them %d entry, giu %d entry cu -> %s'
          % (added, len(new_target) - added, data_js))


if __name__ == '__main__':
    main()
