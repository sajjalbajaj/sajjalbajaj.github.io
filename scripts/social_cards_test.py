import hashlib
import json
from pathlib import Path
import tempfile
import unittest

from PIL import Image
from generate_social_cards import font, generate, wrap


class SocialCardsTest(unittest.TestCase):
    def test_future_posts_unique_urls_and_cache_stability(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            posts = root / '_posts'
            posts.mkdir()
            source = '---\nlayout: post\ntitle: "A practical ERP guide"\ndate: 2030-01-01\nhub: inventory\n---\nBody unchanged.\n'
            first = posts / '2030-01-01-first.md'
            second = posts / '2030-01-01-second.md'
            first.write_text(source)
            second.write_text(source)
            cards = generate(root)
            self.assertEqual(len(cards), 2)
            self.assertEqual(len({entry['image'] for entry in cards.values()}), 2)
            image_path = root / cards['_posts/' + first.name]['image'].lstrip('/')
            with Image.open(image_path) as image:
                self.assertEqual(image.size, (1200, 630))
                self.assertEqual(image.format, 'PNG')
            digest = hashlib.sha256(image_path.read_bytes()).hexdigest()
            modified = image_path.stat().st_mtime_ns
            self.assertEqual(generate(root), cards)
            self.assertEqual(image_path.stat().st_mtime_ns, modified)
            self.assertEqual(hashlib.sha256(image_path.read_bytes()).hexdigest(), digest)
            self.assertEqual(first.read_text(), source)
            first.write_text(source.replace('A practical ERP guide', 'A revised ERP guide'))
            updated = generate(root)
            self.assertNotEqual(updated['_posts/' + first.name]['image'], cards['_posts/' + first.name]['image'])
            self.assertEqual(updated['_posts/' + second.name], cards['_posts/' + second.name])
            self.assertEqual(json.loads((root / '_data/social_images.json').read_text()), updated)

    def test_long_words_wrap_without_horizontal_overflow(self):
        face = font(55, 750)
        lines = wrap('ERP ' + 'VeryLongProductName' * 12, face, 775)
        self.assertGreater(len(lines), 1)
        self.assertTrue(all(face.getlength(line) <= 775 for line in lines))


if __name__ == '__main__':
    unittest.main()
