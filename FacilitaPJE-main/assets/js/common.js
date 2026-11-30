const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

if (mobileMenu && navMenu) {
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) existingNotification.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    document.body.appendChild(notification);

    const removeNotification = () => {
        if (!notification.parentNode) return;
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    };

    setTimeout(removeNotification, 5000);
    notification.querySelector('.notification-close').addEventListener('click', removeNotification);
}

const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }

    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: auto;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .notification-close:hover { opacity: 0.8; }
`;
document.head.appendChild(notificationStyles);

document.querySelectorAll('a[href^="#"]:not(.nav-link)').forEach((anchor) => {
    anchor.addEventListener('click', function (event) {
        event.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

function addLoadingState(element) {
    element.style.opacity = '0.6';
    element.style.pointerEvents = 'none';
}

function removeLoadingState(element) {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
}

const animatedElementsSelector = '.step-card, .tutorial-card, .faq-item, .image-item';
const animationObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.style.animation = 'fadeInUp 0.6s ease-out';
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' })
    : null;

function observeAnimations(root = document) {
    if (!animationObserver) return;
    const elements = root.matches && root.matches(animatedElementsSelector)
        ? [root]
        : root.querySelectorAll(animatedElementsSelector);
    elements.forEach((element) => animationObserver.observe(element));
}

const previousButton = document.getElementById('sectionNavPrev');
const nextButton = document.getElementById('sectionNavNext');

function configurePageNavigation(button) {
    if (!button) return;
    if (!button.dataset.href) {
        button.style.opacity = '0.3';
        button.style.pointerEvents = 'none';
        return;
    }
    button.addEventListener('click', () => {
        window.location.href = button.dataset.href;
    });
}

configurePageNavigation(previousButton);
configurePageNavigation(nextButton);

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu && navMenu) {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        if (window.innerWidth > 768 && mobileMenu && navMenu) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }, 250);
});

document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
    observeAnimations();
});

window.FacilitaPje = {
    showNotification,
    addLoadingState,
    removeLoadingState,
    observeAnimations,
    navigateToPrevSection: () => previousButton && previousButton.click(),
    navigateToNextSection: () => nextButton && nextButton.click()
};
