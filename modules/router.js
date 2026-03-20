/**
 * Router Module
 * Handles page routing and browser history management using the History API
 */

import { loadContent } from './httpClient.js';

/**
 * Router class manages single-page application routing
 */
export class Router {
    constructor(mainSelector = 'main') {
        this.mainElement = document.querySelector(mainSelector);
        this.basePath = 'assets/';
        this.defaultPage = 'home.html';
        this.currentPage = null;
    }

    /**
     * Initialize router with event listeners
     */
    init() {
        // Handle navigation link clicks
        document.addEventListener('click', (e) => this.handleNavigation(e));
        
        // Handle browser back/forward buttons
        window.addEventListener('popstate', (e) => this.handlePopState(e));
        
        // Load initial page
        this.loadPage(this.defaultPage, false);
    }

    /**
     * Handle navigation link clicks
     * @param {Event} event - Click event
     */
    handleNavigation(event) {
        // Check if clicked element is a menu link
        if (!event.target.matches('.menu a')) return;
        
        event.preventDefault();
        const page = event.target.getAttribute('href');

        this.navigateTo(page);
    }

    /**
     * Navigate to a specific page
     * @param {string} page - Page filename (e.g., "about.html")
     */
    navigateTo(page) {
        this.loadPage(page, true);
    }

    /**
     * Load page content
     * @param {string} page - Page filename
     * @param {boolean} pushState - Whether to push to history
     */
    loadPage(page, pushState = true) {
        const url = `${this.basePath}${page}`;
        
        loadContent(this.mainElement, url, {
            onSuccess: () => {
                this.currentPage = page;
                
                // Update browser history
                if (pushState) {
                    const state = { page };
                    const title = this.getTitleFromPage(page);
                    window.history.pushState(state, title, `#${page}`);
                    document.title = `Web Dynamic - ${title}`;
                }
            },
            onError: (error) => {
                console.error(error);
            }
        });
    }

    /**
     * Handle browser back/forward navigation
     * @param {PopStateEvent} event - Popstate event
     */
    handlePopState(event) {
        const page = event.state?.page || this.defaultPage;
        this.loadPage(page, false);
    }

    /**
     * Get readable title from page filename
     * @param {string} page - Page filename
     * @returns {string} - Readable title
     */
    getTitleFromPage(page) {
        return page
            .replace('.html', '')
            .charAt(0)
            .toUpperCase() + page.replace('.html', '').slice(1);
    }
}
