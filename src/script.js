/**
 * AI之道企业官网 - JavaScript功能
 * 导航栏交互、动画效果
 */

import { Collapse } from 'bootstrap'

export function initSite(options = {}) {
    initNavbar();
    initScrollAnimations();
    initBackToTop(options.backToTopLabel || '返回顶部');
    initScrollProgress();
}

/**
 * 导航栏功能
 */
function initNavbar() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 下拉开关交给 Bootstrap；外链/落地页正常跳转
            if (this.classList.contains('dropdown-toggle')) return;

            const targetId = this.getAttribute('href');
            if (!targetId || !targetId.startsWith('#') || targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            e.preventDefault();
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // 移动端关闭菜单
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse?.classList.contains('show')) {
                const bsCollapse = Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
    });
}

/**
 * 滚动动画 - Intersection Observer
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.about-content, .tech-grid, .service-card, .product-card, .step-card'
    );

    // 添加初始样式
    animatedElements.forEach((el, index) => {
        el.classList.add('animate-on-scroll');
        // 为兄弟元素添加交错延迟
        if (el.classList.contains('service-card') ||
            el.classList.contains('product-card') ||
            el.classList.contains('step-card')) {
            const siblings = el.parentElement.querySelectorAll('.animate-on-scroll');
            siblings.forEach((sibling, i) => {
                if (sibling === el) {
                    el.style.transitionDelay = `${i * 80}ms`;
                }
            });
        }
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

    animatedElements.forEach(el => observer.observe(el));
}

/**
 * 返回顶部按钮
 */
function initBackToTop(ariaLabel) {
    const btn = document.createElement('button');
    btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', ariaLabel);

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

    // 滚动显示/隐藏
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            btn.style.opacity = '1';
            btn.style.visibility = 'visible';
        } else {
            btn.style.opacity = '0';
            btn.style.visibility = 'hidden';
        }
    });

    // 点击返回顶部
    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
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
}

/**
 * 滚动进度指示器
 */
function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');

    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${scrollPercent}%`;
    });
}
