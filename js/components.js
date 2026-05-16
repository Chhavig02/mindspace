/**
 * Components.js - Reusable UI Components
 * Using Vanilla JS to manage common elements like Navbar and Footer
 */

const Components = {
    /**
     * Render the Navigation Bar
     * @param {string} activePage - The ID of the active page link
     */
    renderNavbar: function(activePage) {
        const navbar = document.createElement('nav');
        navbar.className = 'navbar';
        navbar.id = 'main-nav';
        
        const navLinks = [
            { id: 'home', text: 'Home', url: 'index.html' },
            { id: 'about', text: 'About', url: 'about.html' },
            { id: 'form', text: 'Check-in', url: 'form.html' },
            { id: 'api', text: 'Community', url: 'api.html' },
            { id: 'extension', text: 'Tools', url: 'extension.html' },
            { id: 'variations', text: 'Variations', url: 'variations.html' },
            { id: 'reflection', text: 'AI Reflection', url: 'reflection.html' }
        ];

        const linksHTML = navLinks.map(link => `
            <li><a href="${link.url}" class="nav-link ${activePage === link.id ? 'active' : ''}">${link.text}</a></li>
        `).join('');

        navbar.innerHTML = `
            <div class="container nav-container">
                <a href="index.html" class="logo">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="16" cy="16" r="14" stroke="#6C63FF" stroke-width="4"/>
                        <path d="M10 16C10 12.6863 12.6863 10 16 10C19.3137 10 22 12.6863 22 16C22 19.3137 19.3137 22 16 22" stroke="#A084E8" stroke-width="4" stroke-linecap="round"/>
                    </svg>
                    MINDSPACE
                </a>
                <ul class="nav-links">
                    ${linksHTML}
                </ul>
                <button class="nav-toggle" aria-label="Toggle navigation">
                    <i class="fas fa-bars"></i>
                </button>
            </div>
        `;

        document.body.prepend(navbar);
        this.initNavbarScroll();
        this.initMobileMenu();
    },

    /**
     * Handle Navbar scroll effect
     */
    initNavbarScroll: function() {
        const nav = document.getElementById('main-nav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    },

    /**
     * Handle Mobile Menu toggle
     */
    initMobileMenu: function() {
        const toggle = document.querySelector('.nav-toggle');
        const links = document.querySelector('.nav-links');
        
        if (toggle) {
            toggle.addEventListener('click', () => {
                links.classList.toggle('mobile-visible');
                // Animation for toggle button would go here
            });
        }
    },

    /**
     * Render the Footer
     */
    renderFooter: function() {
        const footer = document.createElement('footer');
        footer.className = 'footer';
        
        footer.innerHTML = `
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-info">
                        <div class="footer-logo">MINDSPACE</div>
                        <p class="footer-desc">Empowering students to achieve academic excellence through mental wellness and balanced productivity.</p>
                    </div>
                    <div class="footer-col">
                        <h4 class="footer-title">Platform</h4>
                        <ul class="footer-links">
                            <li><a href="index.html" class="footer-link">Home</a></li>
                            <li><a href="about.html" class="footer-link">About Us</a></li>
                            <li><a href="api.html" class="footer-link">Community Feed</a></li>
                            <li><a href="extension.html" class="footer-link">Focus Tools</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4 class="footer-title">Resources</h4>
                        <ul class="footer-links">
                            <li><a href="#" class="footer-link">Crisis Support</a></li>
                            <li><a href="#" class="footer-link">Study Tips</a></li>
                            <li><a href="#" class="footer-link">Meditation Guide</a></li>
                            <li><a href="#" class="footer-link">Student Hub</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4 class="footer-title">Contact</h4>
                        <ul class="footer-links">
                            <li><a href="#" class="footer-link">Help Center</a></li>
                            <li><a href="form.html" class="footer-link">Wellness Check-in</a></li>
                            <li><a href="#" class="footer-link">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; 2024 MINDSPACE. Built for University Assessment.</p>
                    <div class="footer-socials">
                        <!-- Social icons placeholder -->
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(footer);
    },

    /**
     * Render a loading spinner
     * @param {HTMLElement} parent - Element to append spinner to
     */
    showLoader: function(parent) {
        const loader = document.createElement('div');
        loader.className = 'loader-container';
        loader.innerHTML = `
            <div class="spinner"></div>
            <p>Gathering wellness data...</p>
        `;
        parent.innerHTML = '';
        parent.appendChild(loader);
    },

    /**
     * Render an error state
     * @param {HTMLElement} parent - Element to append error to
     * @param {string} message - Error message
     */
    showError: function(parent, message) {
        parent.innerHTML = `
            <div class="error-state glass-card">
                <i class="fas fa-exclamation-circle"></i>
                <h3>Oops! Something went wrong</h3>
                <p>${message}</p>
                <button class="btn btn-primary mt-2" onclick="location.reload()">Try Again</button>
            </div>
        `;
    }
};

// CSS for specific JS-injected components that aren't in base.css
const style = document.createElement('style');
style.textContent = `
    .loader-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 50px;
        text-align: center;
        color: var(--muted-text);
    }
    .spinner {
        width: 40px;
        height: 40px;
        border: 4px solid rgba(108, 99, 255, 0.1);
        border-left-color: var(--primary);
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin-bottom: 15px;
    }
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    .error-state {
        text-align: center;
        padding: 40px;
        max-width: 500px;
        margin: 0 auto;
    }
    .error-state i {
        font-size: 3rem;
        color: var(--error);
        margin-bottom: 20px;
    }
    @media (max-width: 768px) {
        .nav-links.mobile-visible {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 70px;
            left: 0;
            width: 100%;
            background: white;
            padding: 20px;
            box-shadow: var(--shadow-md);
            gap: 15px;
        }
    }
`;
document.head.appendChild(style);
