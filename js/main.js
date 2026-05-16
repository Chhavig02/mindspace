/**
 * Main.js - Entry Point
 * Handles global initializations and animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize common UI elements
    initGlobalAnimations();
    initFaqAccordion();
});

/**
 * Initialize FAQ Accordion Toggles
 */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        // Hide answers by default in CSS or here
        if (answer) answer.style.display = 'none';
        
        if (question) {
            question.addEventListener('click', () => {
                const isOpen = answer.style.display === 'block';
                
                // Close all other FAQs (optional, but cleaner)
                document.querySelectorAll('.faq-answer').forEach(ans => ans.style.display = 'none');
                
                // Toggle current
                answer.style.display = isOpen ? 'none' : 'block';
                
                // Add some visual feedback
                item.classList.toggle('active');
            });
        }
    });
}

/**
 * Initialize Intersection Observer for fade-up animations
 */
function initGlobalAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Once it's visible, we don't need to observe it anymore
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply to all elements with fade-up class
    document.querySelectorAll('.fade-up').forEach(el => {
        observer.observe(el);
    });
}

/**
 * Utility: Format Date
 * @param {string} dateString 
 */
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

/**
 * Utility: Truncate Text
 * @param {string} str 
 * @param {number} n 
 */
function truncate(str, n) {
    return (str.length > n) ? str.substr(0, n - 1) + '&hellip;' : str;
}
