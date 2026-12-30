"""Create delivery-sized texture maps; keep original inputs outside the public tree."""
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parents[1]
delivery = ROOT / 'source-assets/delivery/materials'
delivery.mkdir(parents=True, exist_ok=True)
for source in sorted((ROOT / 'source-assets/materials').glob('*.webp')):
    with Image.open(source) as image:
        image.thumbnail((512, 512), Image.Resampling.LANCZOS)
        image.save(delivery / source.name, 'WEBP', quality=90 if 'nor_gl' in source.name else 84, method=6)
source = ROOT / 'source-assets/portfolio/blue-isle-overview.png'
with Image.open(source) as image:
    image.thumbnail((1280, 800), Image.Resampling.LANCZOS)
    image.convert('RGB').save(ROOT / 'dist/assets/portfolio/blue-isle-overview.webp', 'WEBP', quality=80, method=6)
print('Optimized delivery texture sources and portfolio preview; run npm run build to regenerate the scene pack.')
