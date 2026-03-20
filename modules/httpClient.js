/**
 * HTTP Client Module
 * Handles asynchronous content fetching using the Fetch API
 */

/**
 * Fetches HTML content from a given URL
 * @param {string} url - The URL to fetch
 * @returns {Promise<string>} The fetched HTML content
 * @throws {Error} If the fetch fails
 */
export async function fetchHTML(url) {
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`${response.status}: ${response.statusText}`);
        }
        
        return await response.text();
    } catch (error) {
        throw new Error(`Failed to load ${url}: ${error.message}`);
    }
}

/**
 * Loads content and injects it into a target element
 * @param {HTMLElement} targetElement - The element to inject content into
 * @param {string} url - The URL to fetch
 * @param {Object} callbacks - Callback functions
 * @param {Function} callbacks.onSuccess - Called with HTML content on success
 * @param {Function} callbacks.onError - Called with error message on failure
 */
export async function loadContent(targetElement, url, callbacks = {}) {
    const { onSuccess = () => {}, onError = () => {} } = callbacks;
    
    try {
        const html = await fetchHTML(url);
        targetElement.innerHTML = html;
        onSuccess(html);
    } catch (error) {
        const errorMessage = `Error: ${error.message}`;
        targetElement.innerHTML = `<h1>${errorMessage}</h1>`;
        onError(errorMessage);
    }
}
