import { escapeAttr, escapeHtml } from '../../components/html.js'
import { TRACK_EVENT, umamiEventAttr } from '../../components/umami-event.js'
import { getWukongAnimationMessages } from '../../i18n/get-wukong-animation-messages.js'
import { DEFAULT_LOCALE } from '../../i18n/locales.js'
import { renderSeoHead } from '../../seo/head.js'
import { buildSoftwareApplicationLd, buildFaqPageLd } from '../../seo/json-ld.js'
import { ogImageUrl } from '../../seo/og-image.js'
import { renderDocument } from '../document.js'
import { renderWukongAnimationTopbar, renderWukongAnimationFooter } from './chrome.js'
import showcase from './showcase.json' with { type: 'json' }

const REPO = 'https://github.com/wukongnotnull/wukong-animation'
const PATH = '/wukong-animation/'
// Videos and posters live on the server outside the deployed site (docs/deploy.md).
export const MEDIA_BASE = '/media/wukong-animation/'
const INSTALL = ['/plugin marketplace add wukongnotnull/wukong-animation', '/plugin install wukong-animation@wukong-animation', '/wukong-animation:setup']
const e = escapeHtml

function external(href, label, event, className = '') {
  return `<a class="${escapeAttr(className)}" href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer"${umamiEventAttr(event)}>${e(label)}</a>`
}

function actions(t) {
  return `<div class="wa-actions"><a class="btn btn-lg btn-primary" href="#showcase">${e(t.watch)}</a>${external(REPO, t.github, TRACK_EVENT.githubWukongAnimation, 'btn btn-lg btn-outline-light')}</div>`
}

function groups(t) {
  return showcase.categories
    .map((cat) => ({ cat, name: t.categories[cat], items: showcase.styles.filter((s) => s.category === cat).sort((a, b) => a.order - b.order) }))
    .filter((g) => g.items.length)
}

function formatDuration(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function card(style, locale) {
  const id = escapeAttr(style.id)
  const name = e(style.name[locale])
  const time = style.duration ? `<span class="wa-time">${formatDuration(style.duration)}</span>` : ''
  return `<figure class="wa-film" id="style-${id}"><a class="wa-frame" href="${MEDIA_BASE}videos/${id}.mp4" data-poster="${MEDIA_BASE}posters/${id}.jpg" data-title="${escapeAttr(style.name[locale])}" aria-haspopup="dialog"><img src="${MEDIA_BASE}posters/${id}.jpg" alt="${escapeAttr(style.name[locale])}" loading="lazy">${time}<span class="wa-play" aria-hidden="true"></span></a><figcaption><a href="#style-${id}">${name}</a> <span class="wa-slug">${id}</span></figcaption></figure>`
}

// Category filter with graceful degradation: the chips are real anchors, so
// without JS the page falls back to the previous jump-navigation behavior.
const SHOWCASE_SCRIPT = `<script>(function(){
var nav=document.querySelector('.wa-cats');if(!nav)return;
var tb=document.querySelector('.doc-topbar');
function chrome(){if(tb)document.documentElement.style.setProperty('--wa-chrome',tb.offsetHeight+'px')}
chrome();addEventListener('resize',chrome);
var cats=Array.prototype.slice.call(document.querySelectorAll('.wa-cat'));
var chips=Array.prototype.slice.call(nav.querySelectorAll('a[data-wa-cat]'));
function activate(cat,scroll){
  chips.forEach(function(c){var on=c.getAttribute('data-wa-cat')===cat;c.classList.toggle('is-active',on);if(on)c.setAttribute('aria-current','true');else c.removeAttribute('aria-current')});
  cats.forEach(function(s){s.classList.toggle('is-hidden',cat!=='all'&&s.id!=='cat-'+cat)});
  if(scroll){var first=cats.filter(function(s){return !s.classList.contains('is-hidden')})[0];if(first)first.scrollIntoView({behavior:'smooth',block:'start'})}
}
nav.addEventListener('click',function(ev){
  var a=ev.target.closest('a[data-wa-cat]');if(!a)return;
  ev.preventDefault();var cat=a.getAttribute('data-wa-cat');activate(cat,true);
  history.replaceState(null,'',cat==='all'?'#showcase':'#cat-'+cat);
});
function fromHash(){
  var h=location.hash,m=h.match(/^#cat-(.+)$/),s=h.match(/^#style-(.+)$/);
  if(m&&document.getElementById(m[0].slice(1)))activate(m[1]);
  else if(s){var f=document.getElementById(s[0].slice(1));if(f){var sec=f.closest('.wa-cat');if(sec)activate(sec.id.slice(4));f.scrollIntoView({block:'center'})}}
}
fromHash();addEventListener('hashchange',fromHash);
var dlg=document.getElementById('wa-dialog'),dv=dlg&&dlg.querySelector('video');
if(dv){
  dlg.querySelector('.wa-dialog-close').addEventListener('click',function(){dlg.close()});
  dv.addEventListener('loadedmetadata',function(){if(dv.videoWidth&&dv.videoHeight){dv.style.aspectRatio=dv.videoWidth+' / '+dv.videoHeight;dv.style.width=dv.videoWidth<dv.videoHeight?'auto':''}});
  dlg.addEventListener('click',function(ev){if(ev.target===dlg)dlg.close()});
  dlg.addEventListener('close',function(){dv.pause();dv.removeAttribute('src');dv.load();document.documentElement.style.overflow=''});
  document.addEventListener('click',function(ev){
    var a=ev.target.closest('a.wa-frame');if(!a)return;
    ev.preventDefault();
    dv.setAttribute('src',a.getAttribute('href'));
    dv.setAttribute('poster',a.getAttribute('data-poster')||'');
    var t=a.getAttribute('data-title');if(t)dlg.setAttribute('aria-label',t);
    document.documentElement.style.overflow='hidden';
    dlg.showModal();var p=dv.play();if(p&&p.catch)p.catch(function(){});
  });
}
})()</script>`

function renderShowcase(t, locale) {
  const list = groups(t)
  return `<section class="wa-section ds-shell" id="showcase" aria-labelledby="wa-showcase-title"><p class="wa-eyebrow">02 / SHOWCASE</p><h2 id="wa-showcase-title">${e(t.showcaseTitle.replace('{count}', showcase.styles.length))}</h2><p class="wa-lead">${e(t.showcaseLead)}</p>
      <nav class="wa-cats" aria-label="${escapeAttr(t.watch)}"><a href="#showcase" data-wa-cat="all" class="is-active" aria-current="true">${e(t.all)} <span>${showcase.styles.length}</span></a>${list.map((g) => `<a href="#cat-${escapeAttr(g.cat)}" data-wa-cat="${escapeAttr(g.cat)}">${e(g.name)} <span>${g.items.length}</span></a>`).join('')}</nav>
      ${list.map((g) => `<section class="wa-cat" id="cat-${escapeAttr(g.cat)}" aria-labelledby="wa-cat-${escapeAttr(g.cat)}"><h3 id="wa-cat-${escapeAttr(g.cat)}">${e(g.name)} <span>${g.items.length}</span></h3><div class="wa-grid">${g.items.map((s) => card(s, locale)).join('')}</div></section>`).join('\n      ')}
      <dialog class="wa-dialog" id="wa-dialog"><video controls playsinline preload="metadata"></video><button class="wa-dialog-close" type="button" aria-label="${escapeAttr(t.dismiss)}">×</button></dialog>
      ${SHOWCASE_SCRIPT}
    </section>`
}

export function wukongAnimationSeo(locale = DEFAULT_LOCALE) {
  const { wukongAnimationLanding: t } = getWukongAnimationMessages(locale)
  return renderSeoHead({ locale, path: PATH, title: t.meta.title, description: t.meta.description,
    ogImage: ogImageUrl('wukong-animation'),
    jsonLd: [buildSoftwareApplicationLd({ locale, path: PATH, name: 'wukong-animation', description: t.meta.description, applicationCategory: 'MultimediaApplication', operatingSystem: 'Cross-platform' }), buildFaqPageLd(t.faq)],
  })
}

export function renderWukongAnimationBody(locale = DEFAULT_LOCALE) {
  const { wukongAnimationLanding: t, common } = getWukongAnimationMessages(locale)
  return { bodyClass: 'ds-product wa-landing theme-light', html: `${renderWukongAnimationTopbar({ locale, brandHomeLabel: t.brandHomeLabel, productLabel: 'wukong-animation', langSwitcher: common.langSwitcher })}
    <main>
      <section class="wa-hero ds-shell" id="top"><p class="wa-eyebrow">CLAUDE CODE / CODEX</p><p class="wa-wordmark">wukong<span>-animation</span></p><h1>${e(t.title)}</h1><p class="wa-lead">${e(t.lead)}</p>${actions(t)}<p class="wa-trust">${e(t.trust)}</p></section>
      <section class="wa-section ds-shell" id="features" aria-labelledby="wa-features-title"><p class="wa-eyebrow">01 / HOW IT WORKS</p><h2 id="wa-features-title">${e(t.featuresTitle)}</h2><ol class="wa-features row g-4 ds-boxed-row">${t.features.map(([title, body], i) => `<li class="col-12 col-md-4"><span class="wa-index">0${i + 1}</span><h3>${e(title)}</h3><p>${e(body)}</p></li>`).join('')}</ol></section>
      ${renderShowcase(t, locale)}
      <section class="wa-section ds-shell" id="install" aria-labelledby="wa-install-title"><div class="row g-5 wa-install"><div class="col-12 col-lg-6"><p class="wa-eyebrow">03 / GET STARTED</p><h2 id="wa-install-title">${e(t.installTitle)}</h2><p class="wa-lead">${e(t.installLead)}</p>${external(REPO + '#开始之前你需要准备', t.installOther + ' ↗', TRACK_EVENT.installWukongAnimation)}</div><div class="col-12 col-lg-6"><pre class="wa-code"><code>${INSTALL.map(e).join('\n')}</code></pre><p class="wa-first">${e(t.firstFilm)}</p></div></div></section>
      <section class="wa-section ds-shell wa-faq" id="faq" aria-labelledby="wa-faq-title"><p class="wa-eyebrow">04 / FAQ</p><h2 id="wa-faq-title">${e(t.faqTitle)}</h2><div>${t.faq.map(({ q, a }) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('')}</div></section>
      <section class="wa-close theme-dark" id="cta"><div class="ds-shell"><p class="wa-eyebrow">WUKONG-ANIMATION</p><h2>${e(t.close)}</h2><p class="wa-lead">${e(t.closeLead)}</p>${actions(t)}</div></section>
    </main><div class="ds-shell">${renderWukongAnimationFooter({ locale, labels: { backHome: t.back, tagline: t.tagline } })}</div>` }
}

export function buildWukongAnimationLanding(locale = DEFAULT_LOCALE) {
  const { bodyClass, html } = renderWukongAnimationBody(locale)
  return renderDocument({ locale, seo: wukongAnimationSeo(locale), cssNames: ['ds-core', 'product-chrome', 'wukong-animation-landing'], bodyClass, body: html })
}
