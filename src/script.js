/**
 * AI之道企业官网 - JavaScript功能
 * 导航栏交互、动画效果
 */

export function initSite() {
    initNavbar();
    initScrollAnimations();
    initBackToTop();
    initScrollProgress();
}

/**
 * 导航栏功能
 */
function initNavbar() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }

            // 移动端关闭菜单
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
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
        '.about-content, .tech-grid, .service-card, .product-card, .step-card, .wechat-qrcode'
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
function initBackToTop() {
    if (document.querySelector('.back-to-top')) return;

    const btn = document.createElement('button');
    btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', '返回顶部');

    // 样式
    btn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 48px;
        height: 48px;
        background: linear-gradient(135deg, var(--accent) 0%, var(--accent-dark) 100%);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s var(--ease-out);
        z-index: 999;
        box-shadow: var(--shadow-accent-sm);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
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

    // 悬停效果
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-3px)';
        btn.style.boxShadow = 'var(--shadow-accent-lg)';
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0)';
        btn.style.boxShadow = 'var(--shadow-accent-sm)';
    });
}

/**
 * 滚动进度指示器
 */
let scrollProgressHandler = null;

function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');

    if (!progressBar) return;

    if (scrollProgressHandler) {
        window.removeEventListener('scroll', scrollProgressHandler);
    }

    scrollProgressHandler = () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${scrollPercent}%`;
    };

    window.addEventListener('scroll', scrollProgressHandler);
}
