/**
 * Component Loader Module
 * Handles injection of reusable HTML components (header, footer, etc.)
 * Processes elements with data-include attribute
 */

import { fetchHTML } from './httpClient.js';

/**
 * Injects HTML content into a target element
 * @param {HTMLElement} element - The element to replace with fetched content
 * @param {string} url - The URL to fetch
 */
async function injectComponent(element, url) {
    try {
        const html = await fetchHTML(url);
        element.outerHTML = html;
    } catch (error) {
        const message = `Error loading ${url}: ${error.message}`;
        element.outerHTML = `<div><p>${message}</p></div>`;
    }
}

/**
 * Initializes component injection for all elements with data-include attribute
 * Should be called when DOM is ready
 */
export async function initLoadPersistComponent() {
    const components = document.querySelectorAll('[data-include]');
    
    const loadPromises = Array.from(components).map(el => {
        const url = el.getAttribute('data-include');
        return injectComponent(el, url);
    });
    
    await Promise.all(loadPromises);
}
