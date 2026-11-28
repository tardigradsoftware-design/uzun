"""docs/tts/yeni/VID_xxx.txt → docs/tts/uzun_tts_yeni.csv. 1. satır 'SONRAKI: VID_yyy'. Orijinal Excel'e dokunmaz."""
import csv, glob, json, os, re
root = os.path.dirname(os.path.abspath(__file__))
recs = json.load(open(os.path.join(root, '..', '..', 'storyboards', 'scripts.json')))
recs = recs if isinstance(recs, list) else recs.get('records', recs)
title = {r['id']: r.get('longTitle', '') for r in recs}
rows = []
for f in sorted(glob.glob(os.path.join(root, 'yeni', 'VID_*.txt'))):
    vid = os.path.basename(f)[:-4]
    raw = open(f, encoding='utf8').read().strip().splitlines()
    nxt = ''
    if raw and raw[0].startswith('SONRAKI:'):
        nxt = raw[0].split(':', 1)[1].strip(); raw = raw[1:]
    text = ' '.join(' '.join(raw).split())
    rows.append((vid, title.get(vid, ''), text, len(text.split()), nxt, title.get(nxt, '')))
with open(os.path.join(root, 'uzun_tts_yeni.csv'), 'w', newline='', encoding='utf-8-sig') as fh:
    w = csv.writer(fh); w.writerow(['video id', 'uzun video başlık', 'uzun video tts', 'kelime', 'sonraki video id', 'sonraki video başlık'])
    for r in rows: w.writerow(r)
v2 = [r for r in rows if r[4]]
print(len(rows), 'satır; v2:', len(v2), '; kelime min/max', min(r[3] for r in rows), max(r[3] for r in rows))
bad = [r[0] for r in v2 if not (470 <= r[3] <= 580)]
if bad: print('uzunluk dışı:', bad)
