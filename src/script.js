/**
 * AI之道企业官网 - JavaScript功能
 * 导航栏交互、动画效果
 */

import Collapse from 'bootstrap/js/dist/collapse'
import { renderIcon } from './components/icon.js'

const NAVBAR_SCROLL_OFFSET_PX = 70

export function initSite(options = {}) {
    initNavbar();
    initScrollAnimations();
    bindPageScroll(options.backToTopLabel);
}

function prefersReducedMotion() {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    return Boolean(media?.matches);
}

function scrollBehavior() {
    return prefersReducedMotion() ? 'auto' : 'smooth';
}

function sectionFromHash(hash) {
    if (!hash || hash === '#') return null;
    try {
        return document.querySelector(hash);
    } catch {
        return null;
    }
}

function scrollToSection(section, { smooth = true } = {}) {
    const behavior = smooth && !prefersReducedMotion() ? 'smooth' : 'auto';
    window.scrollTo({
        top: section.offsetTop - NAVBAR_SCROLL_OFFSET_PX,
        behavior
    });
}

function writeLocationHash(hash) {
    if (location.hash === hash) return;
    history.pushState(null, '', hash);
}

function scrollToLocationHash({ smooth = false } = {}) {
    const section = sectionFromHash(location.hash);
    if (!section) return;
    scrollToSection(section, { smooth });
}

/**
 * 导航栏功能
 */
function initNavbar() {
    const navRoot = document.querySelector('.navbar-nav');
    if (!navRoot || navRoot.dataset.navReady === 'true') return;
    navRoot.dataset.navReady = 'true';

    navRoot.addEventListener('click', (event) => {
        const link = event.target.closest('.nav-link');
        if (!link || !navRoot.contains(link)) return;

        // 下拉开关交给 Bootstrap；阻止 href="#" 触发 hash 导航或整页重载
        if (link.classList.contains('dropdown-toggle')) {
            event.preventDefault();
            return;
        }

        const targetId = link.getAttribute('href');
        if (!targetId || !targetId.startsWith('#') || targetId === '#') return;

        const targetSection = document.querySelector(targetId);
        if (!targetSection) return;

        event.preventDefault();
        scrollToSection(targetSection);
        writeLocationHash(targetId);

        // 移动端关闭菜单
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse?.classList.contains('show')) {
            const bsCollapse = Collapse.getInstance(navbarCollapse);
            if (bsCollapse) {
                bsCollapse.hide();
            }
        }
    });

    window.addEventListener('popstate', () => {
        scrollToLocationHash({ smooth: true });
    });
    scrollToLocationHash({ smooth: false });
}

const STAGGER_CLASSES = ['service-card', 'product-card', 'step-card'];
const STAGGER_STEP_MS = 80;

/**
 * 找出一张卡片的级联分组。
 *
 * 栅格里每张卡片可能各自被一层列容器包住（见 build-home.js 的 .col-*），
 * 此时 parentElement 里只有它自己，必须继续往上找。逐级向上取第一个装着
 * 多张同类卡片的祖先——也就是这张卡片所在的那一行/那一组；只找同类，
 * 避免把不相关的区块串成一条长队列。找不到分组就不做级联。
 *
 * 用 document.body.contains() 收口：既限定在 body 之内，又顺带挡掉
 * parentElement 为 null 的情况。
 */
function staggerPeers(card, selector) {
    for (let scope = card.parentElement; document.body.contains(scope); scope = scope.parentElement) {
        const peers = scope.querySelectorAll(selector);
        if (peers.length > 1) return peers;
    }

    return null;
}

/**
 * 滚动动画 - Intersection Observer
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.about-content, .tech-grid, .service-card, .product-card, .step-card'
    );

    // 添加初始样式
    animatedElements.forEach((el) => {
        el.classList.add('animate-on-scroll');

        // 为同一组内的同类卡片添加交错延迟
        const kind = STAGGER_CLASSES.find((name) => el.classList.contains(name));
        if (!kind) return;

        const peers = staggerPeers(el, `.${kind}`);
        if (!peers) return;

        el.style.transitionDelay = `${[...peers].indexOf(el) * STAGGER_STEP_MS}ms`;
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // 动画完成后移除观察
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach((el) => {
        if (revealedOnLoad(el)) {
            el.classList.add('is-visible');
            return;
        }
        observer.observe(el);
    });
}

/**
 * 已经在视口里的卡片同步标成可见。
 * IntersectionObserver 的回调要等下一帧，先加上 animate-on-scroll
 * 会让首屏内容闪一下透明。
 */
function revealedOnLoad(el) {
    const rect = el.getBoundingClientRect();
    if (!rect.height || !rect.width) return false;
    const viewBottom = (window.innerHeight || 0) - 50;
    const top = Math.max(rect.top, 0);
    const bottom = Math.min(rect.bottom, viewBottom);
    return bottom - top >= rect.height * 0.1;
}

/**
 * 返回顶部和进度条共用一个 passive 监听。
 * 状态没变时不写 style，避免每次滚动都触发布局。
 *
 * 返回顶部的 aria-label 必须由调用方按当前语言传入。缺失时宁可不渲染这个便利按钮，
 * 也不能给出语言不符或没有标签的无障碍控件——按钮没了还有 Home 键，
 * 但读屏用户听到一句异语言标签是无法自行补救的。
 */
// Keep the active binding across HMR module evaluation, not only repeated calls.
const PAGE_SCROLL_HANDLER = Symbol.for('waytoai.pageScrollHandler');

function bindPageScroll(backToTopLabel) {
    const previous = window[PAGE_SCROLL_HANDLER];
    if (previous) window.removeEventListener('scroll', previous);
    delete window[PAGE_SCROLL_HANDLER];

    const tasks = [];
    const backToTop = watchBackToTop(backToTopLabel);
    if (backToTop) tasks.push(backToTop);
    const progress = watchScrollProgress();
    if (progress) tasks.push(progress);
    if (!tasks.length) return;

    const handler = () => {
        for (const task of tasks) task();
    };
    window[PAGE_SCROLL_HANDLER] = handler;
    window.addEventListener('scroll', handler, { passive: true });
}

function watchBackToTop(ariaLabel) {
    const label = typeof ariaLabel === 'string' ? ariaLabel.trim() : '';

    if (!label) {
        console.warn('[initSite] 缺少 backToTopLabel，已跳过返回顶部按钮');
        return null;
    }

    const existing = document.querySelector('.back-to-top');
    if (existing) {
        existing.setAttribute('aria-label', label);
        return watchBackToTopVisibility(existing);
    }

    const btn = document.createElement('button');
    btn.innerHTML = renderIcon('arrow-up');
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', label);

    // 样式（零阴影零渐变，见 docs/design-system.md §7）
    btn.style.cssText = `
        position: fixed;
        bottom: var(--space-6);
        right: var(--space-6);
        width: 3rem;
        height: 3rem;
        background: var(--button-primary-bg);
        color: var(--button-primary-text);
        border: var(--border-w) solid var(--button-primary-border);
        border-radius: var(--radius-round);
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: opacity var(--dur-base) var(--ease),
                    background-color var(--dur-base) var(--ease),
                    border-color var(--dur-base) var(--ease);
        z-index: 999;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: var(--fs-detail-l);
    `;

    document.body.appendChild(btn);

    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: scrollBehavior()
        });
    });

    // 悬停：只换颜色，不位移不加阴影
    btn.addEventListener('mouseenter', () => {
        btn.style.background = 'var(--button-primary-bg-hover)';
        btn.style.borderColor = 'var(--button-primary-border-hover)';
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.background = 'var(--button-primary-bg)';
        btn.style.borderColor = 'var(--button-primary-border)';
    });

    return watchBackToTopVisibility(btn);
}

function watchBackToTopVisibility(btn) {
    let shown = btn.style.visibility === 'visible';
    return () => {
        const next = window.pageYOffset > 300;
        if (next === shown) return;
        shown = next;
        btn.style.opacity = next ? '1' : '0';
        btn.style.visibility = next ? 'visible' : 'hidden';
    };
}

/**
 * 滚动进度指示器
 */
function watchScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');

    if (!progressBar) return null;

    let last = '';
    return () => {
        // 页面不比视口高时 docHeight 为 0，除法会得到 NaN；NaN% 是非法 CSS，
        // 浏览器会保留上一次的宽度，进度条就卡在旧值上。
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (window.pageYOffset / docHeight) * 100 : 0;
        const next = `${Math.min(Math.max(scrollPercent, 0), 100)}%`;
        if (next === last) return;
        last = next;
        progressBar.style.width = next;
    };
}
