import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, it } from 'vitest'

it('collects CJK copy from JSON sources while excluding tests and generated font output', () => {
  const fixture = mkdtempSync(join(tmpdir(), 'cjk-json-collection-'))
  const source = join(fixture, 'src')
  const output = join(source, 'styles/fonts/cjk')
  mkdirSync(output, { recursive: true })
  const jsonCopy = '典野领牙顏領紹'
  writeFileSync(join(source, 'messages.json'), JSON.stringify({ label: jsonCopy }))
  writeFileSync(join(source, 'escaped.json'), '{"label":"\\u9732"}')
  writeFileSync(join(source, 'page.js'), "export const title = '记'")
  writeFileSync(join(source, 'page.test.js'), "const onlyInTest = '龘'")
  writeFileSync(join(source, 'asset.bin'), '鬱')
  writeFileSync(join(output, 'generated.svg'), '<text>饕</text>')
  try {
    const result = execFileSync('python3', ['-c', `
import importlib.util
import json
import sys
from pathlib import Path
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location('subset_fonts', sys.argv[1])
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
module.SRC = Path(sys.argv[2])
module.OUT_DIR = Path(sys.argv[3])
print(json.dumps(module.collect_text(), ensure_ascii=False))
`, fileURLToPath(new URL('./subset-cjk-fonts.py', import.meta.url)), source, output], { encoding: 'utf8' })
    expect(new Set(JSON.parse(result))).toEqual(new Set(`${jsonCopy}记露`))
  } finally {
    rmSync(fixture, { recursive: true, force: true })
  }
})

it.each([[0, 'zh-CN'], [3, 'zh-CN'], [5, 'zh-TW'], [8, 'zh-TW']])('adds locale JSON gaps without duplicating supplements or losing shared glyphs (face %i, %s)', (faceIndex, locale) => {
  const fixture = mkdtempSync(join(tmpdir(), 'cjk-json-subset-'))
  const source = join(fixture, 'src')
  const output = join(source, 'styles/fonts/cjk')
  const motion = join(source, 'site/motion-prompt')
  mkdirSync(output, { recursive: true })
  mkdirSync(motion, { recursive: true })
  writeFileSync(join(source, 'page.js'), "export const title = '常'")
  writeFileSync(join(source, 'messages.json'), JSON.stringify({ label: '外' }))
  writeFileSync(join(motion, 'detail-translations.json'), JSON.stringify({ item: { [locale]: { label: '典野常' }, [locale === 'zh-CN' ? 'zh-TW' : 'zh-CN']: { label: '牙' } } }))
  writeFileSync(join(motion, 'detail-guides.json'), '{}')
  writeFileSync(join(motion, 'detail-guide-ui.json'), '{}')
  try {
    const result = execFileSync('python3', ['-c', `
import importlib.util
import json
import sys
from pathlib import Path
from fontTools.ttLib import TTFont
import hashlib
import time
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location('subset_fonts', sys.argv[1])
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
module.ROOT = Path(sys.argv[2])
module.SRC = module.ROOT / 'src'
module.OUT_DIR = module.SRC / 'styles/fonts/cjk'
module.FACES = [module.FACES[int(sys.argv[3])]]
package, source_name, output_name = module.FACES[0]
font_source = module.NODE_MODULES / package / 'files' / source_name
# Decode the locked real font once; subsequent operations exercise the same
# real WOFF2 path with a small input instead of repeating full CJK compression.
module.NODE_MODULES = module.ROOT / 'input' / '@fontsource'
fixture_font = module.NODE_MODULES / package / 'files' / source_name
module.subset_one(font_source, fixture_font, '常外典野牙')
font_source = fixture_font
family = package.rsplit('-', 1)[-1]
weight = output_name.removesuffix('.woff2').rsplit('-', 1)[-1]
supplement_name = f'guide-serif-{family}-400.woff2' if 'serif' in package else f'detail-{family}-{weight}.woff2'
module.subset_one(font_source, module.ROOT / 'public/motion-prompt/fonts' / supplement_name, '野常')
assert module.main() == 0
output = module.OUT_DIR / output_name
if int(sys.argv[3]) == 0:
    first = hashlib.sha256(output.read_bytes()).hexdigest()
    time.sleep(1.1)
    assert module.main() == 0
    assert hashlib.sha256(output.read_bytes()).hexdigest() == first, 'same input must produce identical font bytes'
font = TTFont(output)
print(json.dumps(''.join(chr(cp) for cp in font.getBestCmap() if cp >= 0x2E80), ensure_ascii=False))
`, fileURLToPath(new URL('./subset-cjk-fonts.py', import.meta.url)), fixture, String(faceIndex)], { encoding: 'utf8' })
    expect(new Set(JSON.parse(result.trim().split('\n').at(-1)))).toEqual(new Set('常外典'))
  } finally {
    rmSync(fixture, { recursive: true, force: true })
  }
}, 15000)
