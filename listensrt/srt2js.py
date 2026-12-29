#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
srt2js.py - chuyen .srt (+ .srt tieng Viet, optional) thanh entry cho
data nghe phu de (ebooks/<Module>/data/lst_data_*.js).

Dung:
    python srt2js.py lesson1.en.srt lesson1.vi.srt --id lesson1 --title "Bai 1" --src ebooks/EncListen/EnglishConversation_Premium_2nd/lesson1.mp3
    python srt2js.py lesson1.en.srt --id lesson1 --title "Bai 1" --youtube aqz-KE-bpKQ

    -> in ra khoi JS, copy paste vao mang LISTEN_DATA_* trong ebooks/<Module>/data/lst_data_*.js
       (file mp3/audio copy vao folder media cua module, VD: ebooks/EncListen/EnglishConversation_Premium_2nd/).

Cue chi co so thu tu (VD "1.") duoc gop vao cue ke tiep: t lay tu cue so,
e lay tu cue ke tiep.
"""
import argparse
import re
import sys


def parse_time(s):
    m = re.match(r'(\d+):(\d+):(\d+)[,.](\d+)', s.strip())
    if not m:
        raise ValueError('bad timestamp: %r' % s)
    h, mi, se, ms = map(int, m.groups())
    return h * 3600 + mi * 60 + se + ms / 1000.0


NUMERIC_LABEL_RE = re.compile(r'^\d+\.?$')


def merge_numbered_cues(cues):
    # Cue chi co so thu tu (VD "1.") -> gop vao cue ke tiep, lay t cua cue so
    # va e cua cue ke tiep. Cue so dung truoc cue so khac / cue cuoi giu nguyen.
    out = []
    i = 0
    while i < len(cues):
        s, e, text = cues[i]
        if (NUMERIC_LABEL_RE.match(text) and i + 1 < len(cues)
                and not NUMERIC_LABEL_RE.match(cues[i + 1][2])):
            ns, ne, next_text = cues[i + 1]
            label = text if text.endswith('.') else text + '.'
            out.append((s, ne, label + ' ' + next_text))
            i += 2
            continue
        out.append((s, e, text))
        i += 1
    return out


def parse_srt(path):
    with open(path, encoding='utf-8-sig') as f:
        content = f.read().replace('\r\n', '\n').replace('\r', '\n')
    blocks = re.split(r'\n\s*\n', content.strip())
    out = []
    for b in blocks:
        lines = [ln.strip() for ln in b.strip().split('\n') if ln.strip() != '']
        if len(lines) < 2:
            continue
        # bo dong index neu co
        if re.match(r'^\d+$', lines[0]):
            lines = lines[1:]
        if len(lines) < 2 or '-->' not in lines[0]:
            continue
        start_s, _, end_s = lines[0].partition('-->')
        text = ' '.join(lines[1:])
        text = re.sub(r'<[^>]*>', '', text).strip()  # bo tag <i>...
        text = re.sub(r'\s+', ' ', text)
        if not text:
            continue
        out.append((parse_time(start_s), parse_time(end_s), text))
    return merge_numbered_cues(out)


def js_str(s):
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"


def entry_block(eid, title, cues, vi_list=None, typ='file', src='', bignored=0,
                order=None, highlight='', category=''):
    """Tao 1 entry JS (dung cho data dang AUTO-SYNC, khong co highlight rong)."""
    lines = ['\t{',
             '\t\tid: %s,' % js_str(eid)]
    if bignored is not None:
        lines.append('\t\tbIgnored: %d,' % bignored)
    if order is not None:
        lines.append('\t\torder: %d,' % order)
    lines.append('\t\ttitle: %s,' % js_str(title or eid))
    if highlight:
        lines.append('\t\thighlight: %s,' % js_str(normalize_highlight(highlight)))
    if category:
        lines.append('\t\tcategory: %s,' % js_str(category))
    lines += ['\t\ttype: %s,' % js_str(typ),
              '\t\tsrc: %s,' % js_str(src),
              '\t\tsubs: [']
    for i, (t, e, text) in enumerate(cues):
        v = vi_list[i] if vi_list is not None and i < len(vi_list) else ''
        lines.append('\t\t\t{ t: %.2f, e: %.2f, en: %s, vi: %s },'
                     % (t, e, js_str(text), js_str(v or '')))
    lines += ['\t\t]', '\t},']
    return '\n'.join(lines)


def normalize_highlight(s):
    return ','.join(w.strip() for w in str(s or '').split(',') if w.strip())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('en_srt', help='.srt tieng Anh')
    ap.add_argument('vi_srt', nargs='?', default=None, help='.srt tieng Viet (optional)')
    ap.add_argument('--id', required=True)
    ap.add_argument('--title', default='')
    ap.add_argument('--src', default='', help='VD: ebooks/EncListen/EnglishConversation_Premium_2nd/lesson1.mp3')
    ap.add_argument('--youtube', default='', help='videoId YouTube (thay cho --src)')
    ap.add_argument('--order', type=int, default=None, help='so thu tu (nho len truoc)')
    ap.add_argument('--bignored', type=int, default=None, help='1 = an khoi dropbox')
    ap.add_argument('--highlight', default='', help='tu can to mau, cach nhau bang dau phay (VD: hello,goodbye)')
    ap.add_argument('--category', default='', help='category/folder (VD: conversations/smalltalk/01. greetings)')
    a = ap.parse_args()

    en = parse_srt(a.en_srt)
    vi_map = {}
    if a.vi_srt:
        for s, e, t in parse_srt(a.vi_srt):
            vi_map.setdefault(round(s, 1), t)

    if a.youtube:
        typ, src = 'youtube', a.youtube
    else:
        typ, src = 'file', (a.src or ('ebooks/EncListen/EnglishConversation_Premium_2nd/%s.mp3' % a.id))

    print('\t{')
    print('\t\tid: %s,' % js_str(a.id))
    if a.bignored is not None:
        print('\t\tbIgnored: %d,' % a.bignored)
    if a.order is not None:
        print('\t\torder: %d,' % a.order)
    print('\t\ttitle: %s,' % js_str(a.title or a.id))
    print('\t\thighlight: %s,' % js_str(normalize_highlight(a.highlight)))
    if a.category:
        print('\t\tcategory: %s,' % js_str(a.category))
    print('\t\ttype: %s,' % js_str(typ))
    print('\t\tsrc: %s,' % js_str(src))
    print('\t\tsubs: [')
    for s, e, t in en:
        v = vi_map.get(round(s, 1), '')
        print('\t\t\t{ t: %.2f, e: %.2f, en: %s, vi: %s },'
              % (s, e, js_str(t), js_str(v)))
    print('\t\t]')
    print('\t},')
    print('// %d dong phu de -> paste vao LISTEN_DATA_* trong data file cua module' % len(en), file=sys.stderr)


if __name__ == '__main__':
    main()
