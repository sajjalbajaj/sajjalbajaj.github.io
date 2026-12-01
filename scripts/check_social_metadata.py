"""Check rendered sharing metadata and forum schema after a Jekyll build."""
import argparse
from html.parser import HTMLParser
import json
from pathlib import Path
import struct
from urllib.parse import urlparse


class Metadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta, self.nodes = {}, []
        self.json_buffer = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'meta':
            self.meta[attrs.get('property', attrs.get('name'))] = attrs.get('content', '')
        if tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.json_buffer = ''

    def handle_data(self, value):
        if self.json_buffer is not None:
            self.json_buffer += value

    def handle_endtag(self, tag):
        if tag == 'script' and self.json_buffer is not None:
            value = json.loads(self.json_buffer)
            self.nodes.extend(value.get('@graph', [value]))
            self.json_buffer = None


def check(site):
    posts, forums = 0, 0
    for page in site.rglob('*.html'):
        metadata = Metadata()
        metadata.feed(page.read_text())
        blog = [node for node in metadata.nodes if node.get('@type') == 'BlogPosting']
        if blog:
            posts += 1
            assert len(blog) == 1, f'{page}: duplicate BlogPosting'
            image = metadata.meta.get('og:image', '')
            assert image.startswith('https://'), f'{page}: image must be absolute HTTPS'
            assert not urlparse(image).path.lower().endswith('.svg'), f'{page}: social image is SVG'
            assert image == metadata.meta.get('twitter:image') == blog[0]['image'], f'{page}: inconsistent images'
            assert metadata.meta.get('twitter:card') == 'summary_large_image', f'{page}: small preview card'
            assert metadata.meta.get('twitter:image:alt'), f'{page}: missing sharing image description'
            image_path = urlparse(image).path
            if image_path.startswith('/assets/social/'):
                png = site / image_path.lstrip('/')
                assert png.is_file(), f'{page}: missing generated image'
                with png.open('rb') as stream:
                    header = stream.read(24)
                assert header[:8] == b'\x89PNG\r\n\x1a\n', f'{page}: invalid PNG'
                assert struct.unpack('>II', header[16:24]) == (1200, 630), f'{page}: wrong card size'
        if page.relative_to(site).as_posix().startswith('forum/questions/'):
            forums += 1
            discussions = [node for node in metadata.nodes if node.get('@type') in ('QAPage', 'WebPage')]
            assert len(discussions) == 1, f'{page}: missing discussion page schema'
            if discussions[0]['@type'] == 'QAPage':
                question = discussions[0]['mainEntity']
                answers = question.get('suggestedAnswer', []) + ([question['acceptedAnswer']] if 'acceptedAnswer' in question else [])
                assert question['@type'] == 'Question' and len(answers) > 0, f'{page}: empty QAPage'
                assert question['answerCount'] == len(answers), f'{page}: inaccurate answer count'
                for author in [question.get('author', {})] + [answer.get('author', {}) for answer in answers]:
                    assert author.get('name', '').lower() not in ('question author', 'guest', 'anonymous'), f'{page}: invented author name'
            assert 'article:author' not in metadata.meta, f'{page}: misleading author metadata'
    assert posts, 'No rendered blog posts found'
    print(f'Checked sharing metadata on {posts} posts and schema on {forums} forum pages.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--site', type=Path, default=Path('_site'))
    check(parser.parse_args().site)
