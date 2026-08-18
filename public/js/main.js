document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    const servicesTrigger = document.querySelector('.services-trigger');
    if (servicesTrigger) {
        servicesTrigger.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) { // Mobile tap toggles dropdown
                e.preventDefault();
                const parentLi = servicesTrigger.closest('.mega-dropdown');
                if (parentLi) {
                    parentLi.classList.toggle('mobile-expanded');
                }
            }
        });
    }

});
