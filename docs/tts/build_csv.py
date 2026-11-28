"""docs/tts/yeni/VID_xxx.txt → docs/tts/uzun_tts_yeni.csv (video id, uzun video başlık, uzun video tts). Orijinal Excel'e dokunmaz."""
import csv, glob, json, os
root = os.path.dirname(os.path.abspath(__file__))
recs = json.load(open(os.path.join(root, '..', '..', 'storyboards', 'scripts.json')))
recs = recs if isinstance(recs, list) else recs.get('records', recs)
title = {r['id']: r.get('longTitle', '') for r in recs}
rows = []
for f in sorted(glob.glob(os.path.join(root, 'yeni', 'VID_*.txt'))):
    vid = os.path.basename(f)[:-4]
    text = ' '.join(open(f, encoding='utf8').read().split())
    rows.append((vid, title.get(vid, ''), text, len(text.split())))
with open(os.path.join(root, 'uzun_tts_yeni.csv'), 'w', newline='', encoding='utf-8-sig') as fh:
    w = csv.writer(fh); w.writerow(['video id', 'uzun video başlık', 'uzun video tts', 'kelime'])
    for r in rows: w.writerow(r)
print(len(rows), 'satır; kelime min/max', min(r[3] for r in rows), max(r[3] for r in rows))
