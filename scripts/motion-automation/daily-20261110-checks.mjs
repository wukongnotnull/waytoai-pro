import assert from 'node:assert/strict'

export const day10Refs = new Set([
  "animata--direction-card",
  "animata--expense-tracker",
  "animata--sleep-tracker",
  "animata--led-board",
  "animata--collab-card",
  "animata--webhooks-card",
  "animata--interactive-grid",
  "animata--ripple-button",
  "animata--animatedtimeline",
  "animata--double-underline",
  "animata--speed-dial",
  "animata--disclose-image",
  "animata--expandable",
  "animata--transition-list",
  "kokonut--bento-grid",
  "kokonut--marker-text",
  "kokonut--split-flap-text",
  "kokonut--switch-button",
  "kokonut--dot-field",
  "kokonut--smooth-tab"
])

async function until(check) {
  const end = Date.now() + 5000
  let last
  do {
    try { return await check() } catch (error) { last = error }
    await new Promise(resolve => setTimeout(resolve, 45))
  } while (Date.now() < end)
  throw last
}

const text = (element, value) => until(async () => assert.match(await element.innerText(), value))
const css = (element, property) => element.evaluate((node, key) => getComputedStyle(node)[key], property)
const rects = element => element.evaluateAll(nodes => nodes.map(node => Math.round(node.getBoundingClientRect().height)))

export async function checkDay10(page, frame, slug, mode) {
  const demo = frame.locator('.day10-demo')
  const button = name => frame.getByRole('button', { name, exact: true })
  const toggle = async () => {
    if (mode !== 'toggle') return
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await frame.locator('.day10-demo[data-reduced=true]').waitFor()
  }
  switch (slug) {
    case 'direction-card':
      await text(frame.locator('.direction-container'), /Market/)
      await toggle()
      await button('Next turn').press('Enter')
      await text(frame.locator('.direction-container'), /220m[\s\S]*Canal/)
      assert.equal(await frame.locator('.direction-container svg.lucide-corner-up-left').count(), 1)
      break
    case 'expense-tracker': {
      const bars = frame.locator('.day10-widget .fill')
      const before = await rects(bars)
      await toggle()
      await button('Change week').click()
      await text(demo, /\$200/)
      await until(async () => {
        const after = await rects(bars)
        assert(after[1] > before[1] && after[4] < before[4], 'Weekly proportions must change with the supplied totals')
      })
      break
    }
    case 'sleep-tracker': {
      const bars = frame.locator('.day10-widget [title] > div')
      await until(async () => assert((await rects(bars)).some(h => h > 15)))
      const before = await rects(bars)
      await toggle()
      await button('Change night').click()
      await text(demo, /Night 2/)
      await until(async () => {
        const after = await rects(bars)
        assert(after[0] > before[0] && after[3] > before[3])
      })
      assert(await frame.locator('.day10-widget img').evaluate(img => img.complete && img.naturalWidth > 0))
      break
    }
    case 'led-board': {
      const board = frame.locator('.day10-led [tabindex]')
      await board.focus()
      const dots = board.locator('circle')
      const before = await dots.count()
      await until(async () => assert(await board.locator('circle.fill-purple-500').count() > 10))
      await toggle()
      await button('Change letters').click()
      await board.focus()
      await until(async () => assert((await dots.count()) < before && (await board.locator('circle.fill-purple-500').count()) > 10))
      break
    }
    case 'collab-card': {
      const card = frame.locator('.day10-collab')
      await text(card, /Ari[\s\S]*Sol/)
      if (mode !== 'initial') assert(await card.evaluate(el => el.getAnimations({ subtree: true }).some(a => a.playState === 'running')))
      await toggle()
      await button('Change collaborators').click()
      await text(card, /Mina[\s\S]*Noa/)
      if (mode !== 'normal') assert.equal(await card.evaluate(el => el.getAnimations({ subtree: true }).length), 0)
      break
    }
    case 'webhooks-card': {
      const sender = button('Sender')
      const packet = frame.locator('.day10-webhooks > div > div > div').nth(1)
      const before = (await packet.boundingBox()).x
      await toggle()
      await sender.press('Enter')
      await until(async () => {
        assert.equal(await sender.getAttribute('aria-pressed'), 'true')
        const end = (await frame.getByText('Receiver',{exact:true}).locator('..').boundingBox()).x
        const current = await packet.boundingBox()
        assert(current.x > before + 24 && Math.abs(current.x + current.width / 2 - end) < 8, 'Signal must reach the receiver edge')
      })
      break
    }
    case 'interactive-grid': {
      const cells = frame.getByRole('button', { name: 'Highlight grid path' })
      const painted = frame.locator('.day10-grid button > div')
      await cells.first().press('Enter')
      await until(async () => assert(await painted.evaluateAll(nodes => nodes.some(el => Number(getComputedStyle(el).opacity) > .8))))
      await toggle()
      await cells.last().click()
      await until(async () => assert(await painted.evaluateAll(nodes => nodes.some(el => Number(getComputedStyle(el).opacity) > .8))))
      break
    }
    case 'ripple-button': {
      const trigger = button('Activate ripple')
      if (mode !== 'initial') {
        await page.mouse.move(1, 1)
        await trigger.hover()
        const fill = trigger.locator('.ripple')
        await until(async () => assert(Number(await css(fill, 'opacity')) > .8))
        assert(parseFloat(await css(fill, 'width')) > 100)
      }
      await toggle()
      await trigger.press('Enter')
      await text(demo, /Activated: 1/)
      break
    }
    case 'animatedtimeline': {
      await toggle()
      await button('Review').press('Enter')
      await text(demo, /Milestone: Review/)
      const connector = frame.locator('.day10-timeline [style*="scaleY"]').first()
      await until(async () => assert.match(await css(connector, 'transform'), /matrix\(1, 0, 0, 1, 0, 0\)/))
      break
    }
    case 'double-underline': {
      const stroke = frame.locator('.day10-underline > [aria-hidden]').last()
      await toggle()
      await frame.getByRole('link', { name: 'Read field notes' }).press('Enter')
      await text(demo, /Field notes opened/)
      await until(async () => assert.equal(await css(stroke, 'opacity'), '1'))
      break
    }
    case 'speed-dial': {
      await button('Open actions menu').press('Enter')
      await toggle()
      const first = frame.getByRole('menuitem', { name: 'New note' })
      await first.press('ArrowRight')
      const second = frame.getByRole('menuitem', { name: 'Find note' })
      assert(await second.evaluate(node => node === document.activeElement))
      await second.press('Enter')
      await text(demo, /Action: Find note/)
      assert.equal(await frame.getByRole('menu').count(), 0)
      break
    }
    case 'disclose-image': {
      await button('Reveal vertically').click()
      await frame.locator('[data-axis=vertical] [data-door]').first().waitFor({ state: 'attached' })
      await toggle()
      const image = frame.locator('.day10-disclose img')
      assert(await image.evaluate(node => node.complete && node.naturalWidth > 0))
      if (mode === 'normal') {
        await until(async () => {
          const top = await frame.locator('[data-door]').first().boundingBox()
          assert(top && top.y + top.height < (await image.boundingBox()).y + 1)
        })
      } else assert.equal(await css(frame.locator('[data-door]').first(), 'display'), 'none')
      break
    }
    case 'expandable': {
      const choices = frame.locator('.day10-image-rail [role=button]')
      await toggle()
      await choices.nth(1).press('Enter')
      await until(async () => {
        assert.equal(await choices.nth(1).getAttribute('aria-pressed'), 'true')
        assert((await choices.nth(1).boundingBox()).width > (await choices.first().boundingBox()).width + 25)
        assert.equal(await css(choices.nth(1).locator('img'), 'filter'), 'none')
        const letters = choices.nth(1).locator('[class*="animate-[reveal-up]"]')
        assert.equal(await letters.count(), 6)
        assert(await letters.evaluateAll(nodes => nodes.every(el => Number(getComputedStyle(el).opacity) > .95)), 'All caption letters must reach a visible terminal')
      })
      break
    }
    case 'transition-list':
      await button('Complete first task').click()
      await toggle()
      await text(demo, /2 tasks remaining/)
      await until(async () => assert.equal(await frame.getByText('Review draft', { exact: true }).count(), 0))
      await frame.getByText('Check files', { exact: true }).waitFor()
      break
    case 'bento-grid': {
      const resize = frame.getByRole('button', { name: /^Resize Notes,/ })
      const before = await resize.getAttribute('aria-label')
      await resize.press('ArrowRight')
      await toggle()
      await until(async () => assert.notEqual(await resize.getAttribute('aria-label'), before))
      assert.match(await demo.locator('output').innerText(), /Notes [3-6]/)
      const notes = frame.locator('.day10-bento [class~="group/cell"]').first()
      await until(async () => {
        assert.equal(await notes.locator('small').count(), 1)
        const card = await notes.boundingBox()
        const label = await notes.locator('small').boundingBox()
        assert(label.y + label.height <= card.y + card.height, 'Widget content must fit inside the resized card')
        assert.equal(await css(notes.locator('small').locator('..'), 'opacity'), '1')
      })
      break
    }
    case 'marker-text':
      await button('Draw annotations').click()
      await toggle()
      await text(demo, /Annotations drawn/)
      assert(await frame.locator('.day10-markers svg path').count() >= 3)
      await button('Hide annotations').click()
      await text(demo, /Study notes/)
      break
    case 'split-flap-text':
      await button('Change board message').click()
      await toggle()
      await until(async () => {
        const letters = await frame.locator('.day10-flaps span[aria-hidden=true]').evaluateAll(tiles =>
          tiles.map(tile => [...tile.children].slice(0, 2).map(half => half.textContent).join('')))
        assert.deepEqual(letters, ['OO', 'PP', 'EE', 'NN'], 'Both visible halves of each tile must reach the target letter')
      })
      break
    case 'switch-button': {
      const theme = frame.locator('.day10-theme')
      const before = await css(theme, 'backgroundColor')
      await button('Dark theme').press('Enter')
      await toggle()
      await text(demo, /Local theme: dark/)
      assert.notEqual(await css(theme, 'backgroundColor'), before)
      break
    }
    case 'dot-field': {
      const surface = frame.locator('.day10-dot-field')
      const canvas = surface.locator('canvas')
      const capture = () => canvas.evaluate(node => {
        const ctx = node.getContext('2d')
        const data = ctx.getImageData(0, 0, node.width, node.height).data
        return data.reduce((sum, channel, index) => index % 4 === 3 && channel ? sum + 1 : sum, 0)
      })
      await until(async () => assert(await capture() > 100))
      if (mode !== 'initial') {
        const before = await canvas.evaluate(el => el.toDataURL())
        await surface.click({ position: { x: 60, y: 50 } })
        await until(async () => assert.notEqual(await canvas.evaluate(el => el.toDataURL()), before))
      }
      await toggle()
      await until(async () => assert(await capture() > 100))
      break
    }
    case 'smooth-tab': {
      await frame.getByRole('tab', { name: 'Overview' }).press('ArrowRight')
      await toggle()
      const next = frame.getByRole('tab', { name: 'Notes' })
      await until(async () => assert.equal(await next.getAttribute('aria-selected'), 'true'))
      const panel = frame.getByRole('tabpanel').filter({ hasText: 'Notes panel' })
      await panel.waitFor()
      await until(async () => {
        const box = await panel.boundingBox()
        const host = await frame.locator('.day10-tabs').boundingBox()
        assert(box && host && box.x >= host.x - 1 && box.x + box.width <= host.x + host.width + 1)
      })
      break
    }
    default: throw new Error('No interaction check for ' + slug)
  }
}
