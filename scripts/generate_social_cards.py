"""Generate one deterministic PNG sharing card per post before Jekyll builds."""
import argparse
from datetime import date
from functools import lru_cache
import hashlib
import json
from pathlib import Path
import subprocess

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONT = Path(__file__).resolve().parent / 'fonts' / 'Inter.ttf'
STYLE = '1'
BACKGROUND, INK, MUTED, ACCENT = '#fbf7ef', '#35312b', '#726b62', '#e89900'
RUBY_READER = r'''
require 'yaml'; require 'date'; require 'json'
puts JSON.generate(Dir.glob(File.join(ARGV[0], '_posts', '*.{md,markdown}')).sort.map do |file|
  match = File.read(file).gsub("\r\n", "\n").match(/\A---\n(.*?)\n---\n/m)
  raise "Missing front matter: #{file}" unless match
  meta = YAML.safe_load(match[1], permitted_classes: [Date, Time], aliases: false)
  {path: '_posts/' + File.basename(file), title: meta['social_title'] || meta['seo_title'] || meta['title'],
   hub: meta['hub'] || 'guides', published: meta['date'].to_s[0,10]}
end)
'''


@lru_cache(maxsize=64)
def font(size, weight=400):
    result = ImageFont.truetype(str(FONT), size)
    result.set_variation_by_axes([14, weight])
    return result


def wrap(text, face, width):
    """Wrap by measured pixels, including unusually long product names."""
    lines, current = [], ''
    for word in text.split():
        if current and face.getlength(current + ' ' + word) > width:
            lines.append(current)
            current = ''
        while face.getlength(word) > width:
            end = 1
            while end < len(word) and face.getlength(word[:end + 1]) <= width:
                end += 1
            lines.append(word[:end])
            word = word[end:]
        current = (current + ' ' + word).strip()
    if current:
        lines.append(current)
    return lines


def render(post, destination):
    canvas = Image.new('RGB', (1200, 630), BACKGROUND)
    draw = ImageDraw.Draw(canvas)
    draw.rectangle((0, 0, 1200, 10), fill=ACCENT)
    draw.rounded_rectangle((60, 48, 120, 108), radius=18, fill=ACCENT)
    draw.text((90, 79), 'SB', font=font(24, 750), fill=INK, anchor='mm')
    draw.text((140, 76), 'SAJJAL BAJAJ', font=font(23, 700), fill=INK, anchor='lm')
    draw.text((1140, 76), 'PRACTICAL GUIDES', font=font(17, 600), fill=MUTED, anchor='rm')
    draw.text((60, 155), post['hub'].replace('-', ' ').upper(), font=font(19, 700), fill='#996000')

    title = ' '.join(str(post['title']).split())
    for size in range(55, 27, -1):
        face = font(size, 750)
        lines = wrap(title, face, 775)
        if len(lines) * (size + 12) <= 290:
            break
    else:
        raise ValueError(f"Title cannot fit: {post['path']}")
    y = 205
    for line in lines:
        draw.text((58, y), line, font=face, fill=INK)
        y += size + 12

    labels = {
        'inventory': ['Stock', 'Delivery', 'Checks'],
        'sales': ['Quote', 'Order', 'Invoice'],
        'accounting': ['Record', 'Review', 'Reconcile'],
        'manufacturing': ['Plan', 'Build', 'Cost'],
    }.get(post['hub'], ['Problem', 'Steps', 'Checks'])
    draw.line((1020, 220, 1020, 455), fill='#edcc88', width=6)
    for index, label in enumerate(labels):
        top = 205 + index * 93
        draw.rounded_rectangle((910, top, 1130, top + 65), radius=16, fill='#fff2d7', outline='#e8cb91', width=2)
        draw.text((1020, top + 31), label, font=font(22, 600), fill=INK, anchor='mm')

    draw.line((60, 535, 1140, 535), fill='#e5dbcb', width=2)
    draw.text((60, 576), 'sajjalbajaj.in', font=font(24, 650), fill=INK, anchor='lm')
    published = date.fromisoformat(post['published']).strftime('%d %b %Y')
    draw.text((1140, 576), published, font=font(20), fill=MUTED, anchor='rm')
    canvas.save(destination, format='PNG', optimize=True)


def generate(root):
    output = root / 'assets' / 'social'
    output.mkdir(parents=True, exist_ok=True)
    posts = json.loads(subprocess.check_output(['ruby', '-e', RUBY_READER, str(root)], text=True))
    result = {}
    font_hash = hashlib.sha256(FONT.read_bytes()).hexdigest()
    for post in posts:
        if not post['title']:
            raise ValueError(f"Missing title: {post['path']}")
        signature = hashlib.sha256(json.dumps([STYLE, font_hash, post], sort_keys=True).encode()).hexdigest()[:12]
        name = Path(post['path']).stem + '-' + signature + '.png'
        target = output / name
        if not target.exists():
            render(post, target)
        result[post['path']] = {'image': '/assets/social/' + name, 'alt': 'Guide: ' + str(post['title']),
                              'width': 1200, 'height': 630}
    data = root / '_data'
    data.mkdir(exist_ok=True)
    (data / 'social_images.json').write_text(json.dumps(result, indent=2) + '\n')
    print(f'Prepared {len(result)} unique blog sharing cards.')
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=ROOT)
    generate(parser.parse_args().root.resolve())
