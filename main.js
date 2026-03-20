/**
 * Main Application Entry Point
 * Initializes component loading and routing for the SPA
 */

import { initLoadPersistComponent } from './modules/componentLoader.js';
import { Router } from './modules/router.js';

/**
 * Initialize the application
 */
async function initApp() {
    // Load persistent components (header, footer)
    await initLoadPersistComponent();
    
    // Initialize router
    const router = new Router('main');
    router.init();
}

/**
 * Start the application when DOM is ready
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}