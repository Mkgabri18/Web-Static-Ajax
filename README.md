# Web Dynamic - Single Page Application with AJAX

A modern, modular Single Page Application (SPA) that dynamically loads HTML content without full page reloads, featuring ES6 module architecture, History API routing, and reusable components.

## Project Overview

This project demonstrates how to build a scalable dynamic multi-view website using vanilla JavaScript with modern ES6+ standards. Instead of traditional multi-page navigation, all content is loaded dynamically into a single main container while keeping header and footer components persistent. The application features proper routing with browser history support, allowing users to navigate with back/forward buttons.

### Key Features
- **Modular ES6 Architecture** - Clean, organized code using ES6 modules
- **History API Routing** - Full browser history support with back/forward navigation
- **Component-Based** - Reusable, maintainable components
- **Modern Fetch API** - Replaces XMLHttpRequest with Promises
- **No Dependencies** - Pure vanilla JavaScript
- **Semantic HTML** - Proper accessibility

## Architecture

### Modular Structure

The project is organized into a `modules/` directory containing specialized modules:

#### **modules/httpClient.js** - HTTP Communication
- Uses the modern Fetch API for asynchronous requests
- Provides `fetchHTML()` for raw HTML fetching
- Provides `loadContent()` for direct DOM element injection
- Includes error handling and promise-based API
- Replaces XMLHttpRequest with modern standards

#### **modules/componentLoader.js** - Component Injection
- Processes `data-include` attributes on HTML elements
- Loads and injects persistent components (header, footer)
- Handles multiple component loading in parallel
- Works seamlessly with the routing system

#### **modules/router.js** - Routing & History Management
- `Router` class manages SPA navigation
- Uses History API (`pushState`/`popstate`) for browser history
- Intercepts menu link clicks and loads pages dynamically
- Supports browser back/forward buttons
- Manages browser title and URL hash fragments
- Separates routing logic from DOM manipulation

#### **main.js** - Application Entry Point
- Orchestrates component loading and router initialization
- Clean ES6 module syntax for dependencies
- Handles DOM ready state properly

### File Structure

```
├── modules/
│   ├── httpClient.js        (Fetch & HTTP management)
│   ├── componentLoader.js   (Component injection system)
│   └── router.js            (Routing & History API)
├── assets/
│   ├── header.html          (Navigation & branding)
│   ├── footer.html          (Footer content)
│   ├── home.html            (Landing page)
│   ├── about.html           (About section)
│   ├── contact.html         (Contact form)
│   └── servicios.html       (Services page)
├── index.html               (Main application shell)
├── main.js                  (Application entry point)
├── style.css                (Application styling)
└── README.md                (This file)
```

## How It Works

### Workflow

1. **Page Load**
   - Browser loads `index.html`
   - Script tag with `type="module"` loads `main.js`
   
2. **Initialization**
   - `main.js` imports and calls `initLoadPersistComponent()`
   - Components (header, footer) are injected via `data-include` attributes
   - Router is initialized and loads default home page

3. **Navigation**
   - User clicks a menu link
   - Router's click handler intercepts the event
   - Page content is fetched via Fetch API
   - Content is injected into `<main>` element
   - Browser history is updated using `history.pushState()`

4. **Browser Navigation**
   - User clicks back/forward button
   - `popstate` event fires
   - Router reloads appropriate page without pushing new history entry

### URL Structure & History

Full browser history support means:
- ✅ Back/forward buttons work correctly
- ✅ Bookmarking specific pages works
- ✅ Sharing URLs with others opens the correct page
- ✅ Browser history is maintained

## Getting Started

### Prerequisites
- A modern web browser with ES6+ support
- A local development server (required for AJAX/Fetch to work)

### Installation & Running

1. Clone or download the project
2. Open the project folder in VS Code
3. Use the **Go Live** extension to start a local server
   - Right-click on `index.html` → "Open with Live Server"
   - Or use the "Go Live" button in the status bar
4. Navigate through pages using menu links
5. Test browser history with back/forward buttons

## Code Examples


### Adding a New Page

1. Create HTML file in `assets/` folder (e.g., `gallery.html`)
2. Add menu link in `header.html`:
   ```html
   <a href="gallery.html">Gallery</a>
   ```
3. The router automatically handles the navigation and history
4. URL will update to `#gallery.html` and browser history works automatically

## Browser Compatibility

Requires browsers supporting:
- ES6 (ECMAScript 2015) modules
- Promise API
- Fetch API
- HTML5 History API
- Flexbox CSS

**Supported:** Chrome 61+, Firefox 67+, Safari 11+, Edge 79+

## Modern JavaScript Improvements

### Old vs New

**Before (XMLHttpRequest):**
```javascript
const xhr = new XMLHttpRequest();
xhr.addEventListener("readystatechange", e => {
    if (xhr.readyState !== 4) return;
    if (xhr.status >= 200 && xhr.status < 300) {
        success(xhr.responseText);
    }
});
xhr.open("GET", url);
xhr.send();
```

**After (Fetch API with Async/Await):**
```javascript
const response = await fetch(url);
const html = await response.text();
```

### Benefits
- **Cleaner Code** - Async/await is more readable than callback chains
- **Standards Compliant** - Fetch API is the modern standard
- **Promise-Based** - Better error handling with try/catch
- **Modular** - ES6 modules prevent global variable pollution
- **Maintainable** - Clear separation of concerns


## Future Enhancements

- ✅ Add URL routing without hash fragments (using History API directly)
- ✅ Implement loading spinners/skeletons during page loads
- ✅ Add page transitions and animations
- ✅ Create service workers for offline support
- ✅ Add state management system
- ✅ Implement lazy loading for large pages
- ✅ Add TypeScript support for type safety
- ✅ Create automated tests with Jest or Vitest

## Performance Optimization Tips

1. **Lazy Load Images** - Add `loading="lazy"` attribute to images
2. **Cache Strategy** - Implement service workers for offline support
3. **Code Splitting** - Load non-critical modules asynchronously
4. **Minification** - Minify CSS and JS in production
5. **Compression** - Enable gzip compression on server
