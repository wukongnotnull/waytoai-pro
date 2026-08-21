import { readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/**
 * Chrono Bee 页面是构建时静态输出、从 /css/ 直接加载的，走不到 Vite 的 CSS 管道，
 * 所以 public/css/chronobee-doc.css 必须自带一份 token 层。
 * 这个测试是防止两份定义漂移的唯一保障：改一边不改另一边就会红。
 */
const here = dirname(fileURLToPath(import.meta.url))
const mainCss = readFileSync(resolve(here, '_variables.css'), 'utf8')
const mirrorCss = readFileSync(
  resolve(here, '../../public/css/chronobee-doc.css'),
  'utf8'
)

/** 抽出 `--name: value;` 形式的声明，忽略注释与空白差异 */
function extractDecls(css, prefix) {
  const out = new Map()
  const re = new RegExp(`(--${prefix}[a-z0-9-]*)\\s*:\\s*([^;]+);`, 'gi')
  for (const [, name, value] of css.matchAll(re)) {
    // 同名多次出现时以首次为准（主题类里的语义 token 会重复出现）
    if (!out.has(name)) out.set(name, value.trim().replace(/\s+/g, ' '))
  }
  return out
}

/** 同上，但不限前缀——用于「引用的 token 有没有定义」这类不关心作用域的检查 */
function extractAllDecls(css) {
  const out = new Map()
  const re = /(--[a-z0-9-]+)\s*:\s*([^;{}]+);/gi
  for (const [, name, value] of css.matchAll(re)) {
    if (!out.has(name)) out.set(name, value.trim().replace(/\s+/g, ' '))
  }
  return out
}

/**
 * 按规则块切开 CSS，拿到 { selector, decls, index }。
 *
 * 为什么不能只用「全文扫一遍、同名取首次」：同一个 token 会在多个作用域里出现
 * （:root / :lang(zh) / .theme-*），首次命中的是哪个作用域取决于书写顺序，
 * 跨文件比较就可能拿 A 文件的 .theme-light 去比 B 文件的 .theme-dark。
 * 实测过的两处后果：
 *   1. .theme-dark 那 26 个语义 token 从来没被比过（两份的首次命中都在浅色块）；
 *   2. --measure-* 的 :root 拉丁默认值从来没被比过（主文件首次命中在 :lang(zh)）。
 * 所以下面一律按作用域配对：:root 比 :root，.theme-dark 比 .theme-dark。
 */
function parseBlocks(css) {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const blocks = []
  const walk = (start, end, atRules) => {
    let buf = ''
    let j = start
    while (j < end) {
      if (src[j] !== '{') {
        buf += src[j]
        j++
        continue
      }
      let depth = 1
      let k = j + 1
      while (k < end && depth > 0) {
        if (src[k] === '{') depth++
        else if (src[k] === '}') depth--
        k++
      }
      const selector = buf.trim().replace(/\s+/g, ' ')
      if (/^@(media|supports|layer|container)\b/.test(selector)) {
        walk(j + 1, k - 1, atRules.concat(selector))
      } else if (!selector.startsWith('@')) {
        const decls = [
          ...src.slice(j + 1, k - 1).matchAll(/(--[a-z0-9-]+)\s*:\s*([^;{}]+);/gi),
        ].map(([, name, value]) => [name, value.trim().replace(/\s+/g, ' ')])
        blocks.push({ selector, atRules, decls, index: j })
      }
      buf = ''
      j = k
    }
  }
  walk(0, src.length, [])
  return blocks
}

/**
 * 折成 `作用域 -> Map(token, value)`。选择器列表拆开单独记（镜像写的是
 * `:root, .theme-light`，主文件写的是两个独立块）；同一作用域内后写的赢，跟级联一致。
 *
 * 注意这里只处理「同作用域内」的顺序。不同作用域之间同特异性谁压谁，
 * 由下面那条 :lang(zh) 顺序断言单独守。
 */
function tokensByContext(css) {
  const ctx = new Map()
  for (const block of parseBlocks(css)) {
    if (!block.decls.length) continue
    const prefix = block.atRules.length ? `${block.atRules.join(' > ')} | ` : ''
    for (const selector of block.selector.split(',').map((s) => s.trim())) {
      if (!selector) continue
      const key = prefix + selector
      if (!ctx.has(key)) ctx.set(key, new Map())
      for (const [name, value] of block.decls) ctx.get(key).set(name, value)
    }
  }
  return ctx
}

const mainByContext = tokensByContext(mainCss)
const mirrorByContext = tokensByContext(mirrorCss)

/** 某 token 在任意作用域下出现过——只用于「白名单是否过期」这类存在性检查 */
const mainTokenNames = new Set(
  [...mainByContext.values()].flatMap((decls) => [...decls.keys()])
)
const mirrorTokenNames = new Set(
  [...mirrorByContext.values()].flatMap((decls) => [...decls.keys()])
)

/**
 * 镜像把流式尺寸原语内联成了字面量：_variables.css 写 `--space-4: var(--size-1)`，
 * 镜像写 `--space-4: 1rem`。这是文档化的镜像策略（镜像只带固定档 --size-*），不是漂移，
 * 所以比值之前先把两边的 var(--size-*) 展开成字面量。
 *
 * 展开统一用主文件的 --size-* 表。镜像自带的那份 --size-*（固定档）本身也是共享 token，
 * 会被逐项比较单独校验，因此借用主文件的表不会掩盖 L1 漂移。
 */
const sizePrimitives = new Map(
  [...mainByContext.get(':root')].filter(([name]) => name.startsWith('--size-'))
)

function resolveSizes(value) {
  return value.replace(
    /var\((--size-[a-z0-9-]+)\)/g,
    (whole, name) => sizePrimitives.get(name) ?? whole
  )
}

/**
 * 只在首页（Vite 图内）用得到、故意不镜像的 token。
 *
 * 进这张表的唯一理由是「五个产品页确实不需要它」。
 * 值对不上绝不能靠加白名单消掉——那是漂移，必须改镜像去对齐 _variables.css。
 */
const HOMEPAGE_ONLY = [
  // 分类标识辅助色：只出现在首页产品/技术区块的分类点，产品页配色不用
  ['--swatch-cactus', '首页分类标识色'],
  ['--swatch-olive', '首页分类标识色'],
  ['--swatch-sky', '首页分类标识色'],
  ['--swatch-coral', '首页分类标识色'],
  ['--swatch-fig', '首页分类标识色'],
  ['--swatch-heather', '首页分类标识色'],

  // 流式尺寸原语：镜像按上面的策略把它们内联进 --space-* / --fs-* / --section-*，
  // 不单独定义档位。镜像只保留 ≤1.5rem 的固定档（供 --radius-* 引用）。
  ['--size-2', '镜像内联为字面量'],
  ['--size-2-5', '镜像内联为字面量'],
  ['--size-3', '镜像内联为字面量'],
  ['--size-3-5', '镜像内联为字面量'],
  ['--size-4', '镜像内联为字面量'],
  ['--size-4-5', '镜像内联为字面量'],
  ['--size-5', '镜像内联为字面量'],
  ['--size-6', '镜像内联为字面量'],
  ['--size-7', '镜像内联为字面量'],
  ['--size-8', '镜像内联为字面量'],
  ['--size-10', '镜像内联为字面量'],
  ['--size-12', '镜像内联为字面量'],
  ['--size-14', '镜像内联为字面量'],

  // 首页节奏：产品页用自己的 .doc-shell / .cb-* 布局，不走首页的区块留白档位
  ['--space-12', '首页最大间距档，产品页无此量级'],
  ['--section-none', '首页 section 留白档'],
  ['--section-xs', '首页 section 留白档'],
  ['--section-main', '首页 section 留白档'],
  ['--section-lg', '首页 section 留白档'],
  ['--section-top', '首页 section 留白档'],
  ['--site-margin', '首页外边距，产品页用 --shell 定宽'],
  ['--nav-height', '首页吸顶导航高度，产品页用 .doc-topbar'],

  // 动效：产品页只用 base/slow/reveal 三档与 --ease / --ease-out-expo
  ['--dur-fast', '首页微反馈与进度条'],
  ['--dur-nav', '首页导航开合'],
  ['--ease-out-quart', '首页专用缓动'],
  ['--ease-in-out-quart', '首页专用缓动'],

  // 三级按钮：产品页只用 primary / secondary 两档
  ['--button-tertiary-bg', '产品页无三级按钮'],
  ['--button-tertiary-border', '产品页无三级按钮'],
  ['--button-tertiary-text', '产品页无三级按钮'],
  ['--button-tertiary-bg-hover', '产品页无三级按钮'],
  ['--button-tertiary-border-hover', '产品页无三级按钮'],
  ['--button-tertiary-text-hover', '产品页无三级按钮'],
]

/**
 * 整个作用域都不镜像。跟 HOMEPAGE_ONLY 一样，理由只能是「产品页用不到」。
 * .theme-dark 不在这里：vole 的 install 段、wukong-code 的 evidence/close 段都挂了它，
 * 那 26 个 token 是线上产品页真正在用的，必须逐项比。
 */
const HOMEPAGE_ONLY_CONTEXTS = [
  ['.theme-tinted', '暖色调主题只在首页与 /design-system 展示页出现'],
  ['.theme-clay', '品牌色带主题只在首页与 /design-system 展示页出现'],
]

function expectParity(prefix) {
  const main = extractDecls(mainCss, prefix)
  const mirror = extractDecls(mirrorCss, prefix)

  expect(main.size, `main should define --${prefix}* tokens`).toBeGreaterThan(0)

  for (const [name, value] of mirror) {
    expect(main.has(name), `${name} exists in _variables.css`).toBe(true)
    expect(mirror.get(name), `${name} value matches _variables.css`).toBe(
      main.get(name)
    )
    expect(value).toBe(main.get(name))
  }
}

describe('token parity: _variables.css ↔ chronobee-doc.css', () => {
  it('两份都定义了的 token，同作用域下值必须一致（正向全量）', () => {
    const drifted = []
    let compared = 0

    for (const [context, mirrorDecls] of mirrorByContext) {
      const mainDecls = mainByContext.get(context)
      // 镜像自己的组件规则（.doc-* 里的局部 token）在主文件没有对应作用域，跳过
      if (!mainDecls) continue

      for (const [name, mirrorValue] of mirrorDecls) {
        if (!mainDecls.has(name)) continue
        compared++
        if (resolveSizes(mirrorValue) !== resolveSizes(mainDecls.get(name))) {
          drifted.push(
            `${context} ${name}: _variables.css=${mainDecls.get(name)} / chronobee-doc.css=${mirrorValue}`
          )
        }
      }
    }

    expect(compared, '两份文件应有大量同作用域共享 token').toBeGreaterThan(150)
    expect(drifted, '镜像的值必须跟着 _variables.css 走').toEqual([])
  })

  it('_variables.css 的每个 token 都要在同名作用域里镜像，或上白名单（反向全量）', () => {
    const allowedTokens = new Set(HOMEPAGE_ONLY.map(([name]) => name))
    const allowedContexts = new Set(HOMEPAGE_ONLY_CONTEXTS.map(([name]) => name))
    const unmirrored = []

    for (const [context, mainDecls] of mainByContext) {
      if (allowedContexts.has(context)) continue
      const mirrorDecls = mirrorByContext.get(context)
      expect(
        mirrorDecls,
        `chronobee-doc.css 缺少作用域 ${context}；要么补上，要么写进 HOMEPAGE_ONLY_CONTEXTS`
      ).toBeTruthy()

      for (const name of mainDecls.keys()) {
        if (!mirrorDecls.has(name) && !allowedTokens.has(name)) {
          unmirrored.push(`${context} ${name}`)
        }
      }
    }

    expect(
      unmirrored,
      '新 token 要么同步进 chronobee-doc.css 的同名作用域，要么写进 HOMEPAGE_ONLY 并说明理由'
    ).toEqual([])
  })

  it('白名单不含已经镜像过的 token，也不含已删除的 token', () => {
    const stale = HOMEPAGE_ONLY.filter(([name]) => mirrorTokenNames.has(name)).map(
      ([name]) => name
    )
    expect(stale, '这些 token 已经在镜像里了，从 HOMEPAGE_ONLY 删掉').toEqual([])

    const dangling = HOMEPAGE_ONLY.filter(([name]) => !mainTokenNames.has(name)).map(
      ([name]) => name
    )
    expect(dangling, '这些 token 已从 _variables.css 删除，从 HOMEPAGE_ONLY 删掉').toEqual(
      []
    )

    const staleContexts = HOMEPAGE_ONLY_CONTEXTS.filter(([name]) =>
      mirrorByContext.has(name)
    ).map(([name]) => name)
    expect(
      staleContexts,
      '这些作用域已经在镜像里了，从 HOMEPAGE_ONLY_CONTEXTS 删掉'
    ).toEqual([])

    for (const [name, reason] of [...HOMEPAGE_ONLY, ...HOMEPAGE_ONLY_CONTEXTS]) {
      expect(reason, `${name} 必须写明不镜像的理由`).toBeTruthy()
    }
  })

  it('原语色板一致', () => {
    expectParity('swatch-')
  })

  it('字体栈一致', () => {
    expectParity('font-')
  })

  it('字重、行高、字距一致', () => {
    expectParity('fw-')
    expectParity('lh-')
    expectParity('ls-')
  })

  it('形状与描边一致', () => {
    expectParity('radius-')
    expectParity('border-w')
    expectParity('focus-')
  })

  it('中文排印修正块一致', () => {
    // 负字距归零 + 更松行高，两份必须同步，否则 Chrono Bee 的中文会回到拉丁度量
    for (const [name, css] of [
      ['_variables.css', mainCss],
      ['chronobee-doc.css', mirrorCss],
    ]) {
      const block = css.match(/:lang\(zh\)\s*\{([^}]+)\}/)?.[1] ?? ''
      expect(block, `${name} defines :lang(zh)`).not.toBe('')
      expect(block, `${name} zeroes negative tracking`).toMatch(/--ls-tight:\s*0;/)
      expect(block, `${name} zeroes negative tracking`).toMatch(/--ls-tighter:\s*0;/)
      expect(block, `${name} loosens body leading`).toMatch(/--lh-normal:\s*1\.65;/)
      expect(block, `${name} loosens display leading`).toMatch(/--lh-tight:\s*1\.25;/)
      expect(block, `${name} trims CJK punctuation`).toMatch(/text-spacing-trim:\s*trim-start/)
      expect(block, `${name} enables autospace`).toMatch(/text-autospace:\s*normal/)
      expect(block, `${name} uses strict line-break`).toMatch(/line-break:\s*strict/)
      expect(block, `${name} uses em measures`).toMatch(/--measure-body:\s*36em/)
    }
  })

  it('繁体字形覆写一致', () => {
    for (const [name, css] of [
      ['_variables.css', mainCss],
      ['chronobee-doc.css', mirrorCss],
    ]) {
      const block = css.match(/html\[lang="zh-TW"\]\s*\{([^}]+)\}/)?.[1] ?? ''
      expect(block, `${name} defines html[lang="zh-TW"]`).not.toBe('')
      expect(block, `${name} swaps sans to TC`).toMatch(/'Noto Sans TC'/)
      expect(block, `${name} swaps serif to TC`).toMatch(/'Noto Serif TC'/)
    }
  })

  it(':lang(zh) 后置于定义 --lh-* 的 :root，否则同特异性会被覆盖', () => {
    for (const [name, css] of [
      ['_variables.css', mainCss],
      ['chronobee-doc.css', mirrorCss],
    ]) {
      const rootLh = css.indexOf('--lh-tight:')
      const langZh = css.indexOf(':lang(zh) {')
      expect(rootLh, `${name} defines --lh-tight`).toBeGreaterThan(-1)
      expect(langZh, `${name} defines :lang(zh) rule`).toBeGreaterThan(-1)
      expect(langZh, `${name}: :lang(zh) must come after :root`).toBeGreaterThan(rootLh)
    }
  })

  it(':lang(zh) 覆写的每个 token，:root 都不许在它之后再声明一遍', () => {
    // 上一条只盯着 --lh-tight 这一个锚点，够不着后面那些 :root 块。
    // --measure-* 就是从这个缝里漏掉的：:lang(zh) 写了 14em/36em，
    // 后面「间距与节奏」的 :root 又写了 24ch/70ch，同特异性后写的赢，中文覆写整个失效。
    for (const [name, css] of [
      ['_variables.css', mainCss],
      ['chronobee-doc.css', mirrorCss],
    ]) {
      const blocks = parseBlocks(css)
      const langBlock = blocks.find((b) => b.selector === ':lang(zh)')
      expect(langBlock, `${name} defines :lang(zh)`).toBeTruthy()

      const overridden = new Set(langBlock.decls.map(([token]) => token))
      const clobbered = []
      for (const block of blocks) {
        if (block.index <= langBlock.index) continue
        if (!block.selector.split(',').some((s) => s.trim() === ':root')) continue
        for (const [token] of block.decls) {
          if (overridden.has(token)) clobbered.push(token)
        }
      }

      expect(
        clobbered,
        `${name}: 这些 token 在 :lang(zh) 之后又被 :root 声明，中文覆写会被压掉`
      ).toEqual([])
    }
  })

  it('产品页引用的每个 var() 都有定义', () => {
    // 白名单让「这个 token 不镜像」成了合法选项，就得有人盯着「产品页其实在用它」：
    // 少一个定义不会报错，只会让那条声明整条失效——--gap-xs 就是这样静默丢掉的。
    // 五个产品页都只加载 chronobee-doc.css + 自己那份，见 src/pages/*/build-landing.js。
    const cssDir = resolve(here, '../../public/css')
    const baseTokens = extractAllDecls(
      readFileSync(resolve(cssDir, 'chronobee-doc.css'), 'utf8')
    )

    for (const file of readdirSync(cssDir).filter((f) => f.endsWith('.css'))) {
      const css = readFileSync(resolve(cssDir, file), 'utf8')
      const own = extractAllDecls(css)
      // 带兜底值的 var(--x, y) 不算悬空
      const referenced = [...css.matchAll(/var\(\s*(--[a-z0-9-]+)\s*\)/g)].map((m) => m[1])
      const undefinedRefs = [
        ...new Set(referenced.filter((t) => !own.has(t) && !baseTokens.has(t))),
      ]
      expect(undefinedRefs, `${file} 引用了未定义的 token`).toEqual([])
    }
  })

  it('镜像文件覆盖了 Chrono Bee 实际用到的全部原语色板', () => {
    const mirrorSwatches = extractDecls(mirrorCss, 'swatch-')
    const landingCss = readFileSync(
      resolve(here, '../../public/css/chronobee-landing.css'),
      'utf8'
    )
    const used = new Set(
      [...`${mirrorCss}${landingCss}`.matchAll(/var\((--swatch-[a-z0-9-]+)/g)].map(
        (m) => m[1]
      )
    )
    for (const token of used) {
      expect(mirrorSwatches.has(token), `${token} is defined`).toBe(true)
    }
  })
})

describe('Chrono Bee 遵守零阴影零渐变约定', () => {
  const landingCss = readFileSync(
    resolve(here, '../../public/css/chronobee-landing.css'),
    'utf8'
  )
  const qnotoLandingCss = readFileSync(
    resolve(here, '../../public/css/qnoto-landing.css'),
    'utf8'
  )

  it('两个文件都不含 box-shadow 与渐变', () => {
    for (const [name, css] of [
      ['chronobee-doc.css', mirrorCss],
      ['chronobee-landing.css', landingCss],
      ['qnoto-landing.css', qnotoLandingCss],
    ]) {
      expect(css, `${name} has no box-shadow`).not.toMatch(/box-shadow\s*:/)
      expect(css, `${name} has no gradient`).not.toMatch(/(linear|radial)-gradient/)
    }
  })

  it('不再使用毛玻璃', () => {
    expect(mirrorCss).not.toMatch(/backdrop-filter/)
    expect(landingCss).not.toMatch(/backdrop-filter/)
  })

  it('不再引用已删除的旧 token', () => {
    const legacy =
      /var\(--(bg-primary|bg-secondary|bg-tertiary|bg-inverse|accent-hover|accent-light|accent-dark|accent-muted|text-primary|text-secondary|text-inverse|border-default|border-accent|surface-overlay|shadow-|font-display|font-body|ease-out[,)])/
    expect(mirrorCss).not.toMatch(legacy)
    expect(landingCss).not.toMatch(legacy)
  })
})
