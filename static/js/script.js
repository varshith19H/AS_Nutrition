/**
 * AS Nutrition Centre Main Script
 */

document.addEventListener('DOMContentLoaded', () => {

    // Loader logic
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.classList.add('hidden');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500); // Wait for transition
        }
    });

    // 1. Mobile Menu Toggle icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Header scroll effect
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-list');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }

    // Form Handling
    const leadForm = document.getElementById('lead-form');
    const formSuccess = document.getElementById('form-success');

    if (leadForm && formSuccess) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual submission

            // Simple validation simulation
            const btn = leadForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Submitting...';
            btn.disabled = true;

            // Simulate network request
            setTimeout(() => {
                leadForm.style.display = 'none';
                formSuccess.style.display = 'block';

                // Optional: reset form if needed after some time
                // leadForm.reset();
            }, 1000);
        });
    }
});
