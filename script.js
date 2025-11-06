/**
 * AI之道企业官网 - 主要JavaScript功能
 * 包含导航栏交互、表单处理、动画效果等功能
 */

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initScrollAnimations();
    initContactForm();
    initFloatingElements();
    initTypingEffect();
    initParticleEffect();
    initImageLazyLoad(); // 初始化图片懒加载
});

/**
 * 初始化粒子效果
 * 在主页横幅区域创建动态粒子背景
 */
function initParticleEffect() {
    const particlesContainer = document.getElementById('particles-container');
    if (!particlesContainer) return;
    
    const particleTypes = ['glow', 'blue', 'purple'];
    const specialParticleTypes = ['glow', 'blue', 'purple'];
    
    /**
     * 创建单个粒子元素
     */
    function createParticle(isSpecial = false) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // 随机选择粒子类型
        const randomType = particleTypes[Math.floor(Math.random() * particleTypes.length)];
        particle.classList.add(randomType);
        
        // 设置粒子大小
        let size;
        if (isSpecial) {
            // 特殊大粒子（8-16px）
            size = Math.random() * 8 + 8;
            particle.style.opacity = '0.9';
        } else {
            // 普通粒子（3-12px）
            size = Math.random() * 9 + 3;
        }
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // 设置粒子起始位置
        particle.style.left = Math.random() * 100 + '%';
        particle.style.bottom = '-10px';
        
        // 设置动画持续时间（8-15秒）
        const duration = Math.random() * 7 + 8;
        particle.style.animationDuration = duration + 's';
        
        // 设置水平漂移
        const drift = (Math.random() - 0.5) * 100;
        particle.style.setProperty('--drift', drift + 'px');
        
        return particle;
    }
    
    /**
     * 生成粒子
     */
    function generateParticle() {
        // 10%概率生成特殊大粒子
        const isSpecial = Math.random() < 0.1;
        const particle = createParticle(isSpecial);
        particlesContainer.appendChild(particle);
        
        // 粒子动画结束后移除
        particle.addEventListener('animationend', function() {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        });
    }
    
    // 初始生成一些粒子
     for (let i = 0; i < 25; i++) {
         setTimeout(() => generateParticle(), i * 150);
     }
     
     // 持续生成粒子
     setInterval(generateParticle, 200);
}

/**
 * 初始化导航栏功能
 * 包含平滑滚动功能（背景色保持固定不变）
 */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // 确保导航栏背景色保持固定（不随滚动变化）
    // 背景色已在CSS中设置，这里不再修改
    
    // 为导航链接添加平滑滚动效果
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * 初始化滚动动画效果
 * 当元素进入视口时触发动画
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // 为服务卡片添加延迟动画
                if (entry.target.classList.contains('service-card')) {
                    const cards = entry.target.parentElement.parentElement.querySelectorAll('.service-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                }
                
                // 为产品卡片添加延迟动画
                if (entry.target.classList.contains('product-card')) {
                    const cards = entry.target.parentElement.parentElement.querySelectorAll('.product-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, index * 150);
                    });
                }
            }
        });
    }, observerOptions);
    
    // 观察需要动画的元素
    const animatedElements = document.querySelectorAll('.service-card, .product-card, .about-content, .tech-grid');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

/**
 * 初始化联系表单功能
 * 包含表单验证和提交处理
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(this);
            const formInputs = this.querySelectorAll('input, textarea');
            const submitBtn = this.querySelector('button[type="submit"]');
            
            // 简单的表单验证
            let isValid = true;
            formInputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ff6b6b';
                    input.style.boxShadow = '0 0 10px rgba(255, 107, 107, 0.3)';
                } else {
                    input.style.borderColor = '';
                    input.style.boxShadow = '';
                }
            });
            
            if (!isValid) {
                showNotification('请填写所有必填字段', 'error');
                return;
            }
            
            // 模拟表单提交
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 发送中...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.innerHTML = '发送消息';
                submitBtn.disabled = false;
                this.reset();
                showNotification('消息发送成功！我们会尽快与您联系。', 'success');
            }, 2000);
        });
    }
}

/**
 * 显示通知消息
 * @param {string} message - 通知内容
 * @param {string} type - 通知类型 (success, error, info)
 */
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // 添加样式
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
    `;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 关闭按钮事件
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0;
        margin-left: 10px;
    `;
    
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
    
    // 自动关闭
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

/**
 * 初始化浮动元素动画
 * 为主页的浮动图标添加鼠标交互效果
 */
function initFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    floatingElements.forEach(element => {
        // 鼠标悬停效果
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) translateY(-10px)';
            this.style.background = 'rgba(255, 215, 0, 0.3)';
            this.style.boxShadow = '0 10px 25px rgba(255, 215, 0, 0.4)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
            this.style.background = 'rgba(255, 255, 255, 0.1)';
            this.style.boxShadow = 'none';
        });
        
        // 点击效果
        element.addEventListener('click', function() {
            this.style.animation = 'none';
            this.style.transform = 'scale(0.9)';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.animation = 'float 6s ease-in-out infinite';
            }, 150);
        });
    });
}

/**
 * 初始化打字机效果
 * 为主标题添加动态打字效果
 */
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    
    const originalText = heroTitle.innerHTML;
    const textContent = '探索AI之道';
    const gradientText = '<span class="text-gradient">AI之道</span>';
    
    // 清空原始内容
    heroTitle.innerHTML = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < textContent.length) {
            if (i === 2) { // 在"探索"之后
                heroTitle.innerHTML = '探索' + gradientText.substring(0, (i - 2) * 20);
            } else if (i < 2) {
                heroTitle.innerHTML = textContent.substring(0, i + 1);
            }
            i++;
            setTimeout(typeWriter, 150);
        } else {
            // 完成后显示完整内容
            heroTitle.innerHTML = '探索' + gradientText;
        }
    };
    
    // 延迟开始打字效果
    setTimeout(typeWriter, 1000);
}

/**
 * 添加页面滚动进度条
 */
function initScrollProgress() {
    // 创建进度条元素
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #667eea, #764ba2);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    // 监听滚动事件
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

/**
 * 添加返回顶部按钮
 */
function initBackToTop() {
    // 创建返回顶部按钮
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top-btn';
    
    // 动态计算footer高度，确保按钮不覆盖footer
    function updateButtonPosition() {
        const footer = document.querySelector('footer');
        const footerHeight = footer ? footer.offsetHeight : 120;
        const bottomOffset = footerHeight + 20; // footer高度 + 20px间距
        
        // 根据屏幕宽度调整位置
        if (window.innerWidth <= 576) {
            // 移动端：右侧居中，距离底部更远
            backToTopBtn.style.bottom = (footerHeight + 15) + 'px';
            backToTopBtn.style.right = '15px';
        } else if (window.innerWidth <= 768) {
            // 平板：右侧居中
            backToTopBtn.style.bottom = (footerHeight + 20) + 'px';
            backToTopBtn.style.right = '20px';
        } else {
            // 桌面端：默认位置
            backToTopBtn.style.bottom = (footerHeight + 30) + 'px';
            backToTopBtn.style.right = '30px';
        }
    }
    
    backToTopBtn.style.cssText = `
        position: fixed;
        width: 50px;
        height: 50px;
        background: linear-gradient(45deg, #667eea, #764ba2);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(backToTopBtn);
    
    // 等待DOM完全加载后再初始化位置
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateButtonPosition);
    } else {
        // DOM已加载完成，立即计算
        setTimeout(updateButtonPosition, 100);
    }
    
    // 窗口大小变化时重新计算位置
    window.addEventListener('resize', updateButtonPosition);
    
    // 监听滚动事件
    let resizeTimer;
    window.addEventListener('scroll', () => {
        // 控制按钮显示/隐藏
        if (window.pageYOffset > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
        }
        
        // 页面滚动时也重新计算位置（防止footer内容变化）
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(updateButtonPosition, 100);
    });
    
    // 点击返回顶部
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // 悬停效果
    backToTopBtn.addEventListener('mouseenter', () => {
        backToTopBtn.style.transform = 'scale(1.1)';
        backToTopBtn.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
    });
    
    backToTopBtn.addEventListener('mouseleave', () => {
        backToTopBtn.style.transform = 'scale(1)';
        backToTopBtn.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
    });
}

/**
 * 初始化数字计数动画
 */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-item h4');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.textContent.replace(/\D/g, ''));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + (counter.textContent.includes('+') ? '+' : counter.textContent.replace(/\d/g, ''));
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + (counter.textContent.includes('+') ? '+' : counter.textContent.replace(/\d/g, ''));
            }
        };
        
        updateCounter();
    };
    
    // 使用 Intersection Observer 触发动画
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                animateCounter(counter);
                observer.unobserve(counter);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// 初始化所有功能
document.addEventListener('DOMContentLoaded', function() {
    initScrollProgress();
    initBackToTop();
    initCounterAnimation();
});

// 添加CSS动画关键帧
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

/**
 * 初始化图片懒加载
 * 对于不支持原生 loading="lazy" 的浏览器，使用 IntersectionObserver 实现懒加载
 */
function initImageLazyLoad() {
    // 检查浏览器是否支持原生懒加载
    if ('loading' in HTMLImageElement.prototype) {
        // 浏览器支持原生懒加载，不需要额外处理
        return;
    }
    
    // 对于不支持原生懒加载的浏览器，使用 IntersectionObserver
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if (images.length === 0) return;
    
    // 创建 IntersectionObserver
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                // 如果图片还没有加载，添加 data-src 属性或直接加载
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                
                // 添加加载完成类
                img.classList.add('loaded');
                
                // 停止观察已加载的图片
                observer.unobserve(img);
            }
        });
    }, {
        // 提前开始加载（在图片进入视口前 200px）
        rootMargin: '200px'
    });
    
    // 观察所有带有 loading="lazy" 的图片
    images.forEach(img => {
        // 如果图片还没有 src，可以设置一个占位符或延迟加载
        if (img.src) {
            imageObserver.observe(img);
        }
    });
}