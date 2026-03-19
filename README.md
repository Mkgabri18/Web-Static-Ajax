# Web Dynamic - Single Page Application with AJAX

A lightweight Single Page Application (SPA) that dynamically loads HTML content without full page reloads, creating a smooth user experience with reusable components.

## Project Overview

This project demonstrates how to build a dynamic multi-view website using vanilla JavaScript and AJAX (XMLHttpRequest) technology. Instead of traditional multi-page navigation, all content is loaded dynamically into a single main container while keeping header and footer components persistent.

### Key Technologies
- **AJAX (XMLHttpRequest)**: For asynchronous HTML content loading
- **Vanilla JavaScript**: No frameworks or dependencies required
- **HTML5 & CSS3**: Semantic markup and modern styling
- **Component-Based Architecture**: Reusable header, footer, and page sections

## Architecture

### Core Components

1. **index.html** - Main entry point
   - Contains the page shell with header, main content area, and footer placeholders
   - Loads persistent components via `include-html.js`
   - Initializes dynamic content loading via `main.js`

2. **main.js** - Dynamic Content Loader
   - Loads `home.html` on page initialization
   - Intercepts menu link clicks and dynamically loads corresponding page content
   - Uses XMLHttpRequest for asynchronous content fetching
   - Provides error handling for failed requests

3. **include-html.js** - Component Injector
   - Lightweight utility that processes `data-include` attributes
   - Replaces placeholder elements with fetched HTML content
   - Perfect for injecting persistent header and footer components
   - Includes error handling for missing files

4. **style.css** - Responsive Styling
   - Flexbox-based layout ensuring footer sticks to bottom
   - Responsive container with max-width constraint
   - Consistent typography and spacing

### Page Structure

```
├── assets/
│   ├── header.html      (Navigation & branding)
│   ├── footer.html      (Footer content)
│   ├── home.html        (Landing page)
│   ├── about.html       (About section)
│   ├── contact.html     (Contact form)
│   ├── servicios.html   (Services page)
│   └── include-html.js  (Component injection utility)
├── index.html           (Main application shell)
├── main.js              (Dynamic content loader)
└── style.css            (Application styling)
```

## How It Works

1. Page loads with header and footer injected via `include-html.js`
2. Home page content is automatically loaded into the main container
3. User clicks a menu link → JavaScript intercepts the event
4. AJAX request fetches the new page content
5. Page content dynamically updates without full page reload
6. Header and footer remain persistent

## Getting Started

### Prerequisites
- A modern web browser with ES6+ support
- A local development server (required for AJAX to work)

### Installation & Running

1. Clone or download the project
2. Open the project folder in VS Code
3. Use the **Go Live** extension to start a local server
   - Right-click on `index.html` → "Open with Live Server"
   - Or use the "Go Live" button in the status bar
4. Navigate through pages using menu links

## Features

✅ **No Page Reloads** - Need smooth navigation between pages  
✅ **Persistent Components** - Header and footer remain visible during navigation  
✅ **Error Handling** - Displays error messages for failed content loads  
✅ **Lightweight** - No dependencies, pure vanilla JavaScript   
✅ **Component Reusability** - Easy to maintain and scale  

## Example: Adding a New Page

1. Create a new HTML file in the `assets/` folder (e.g., `gallery.html`)
2. Add a menu link in `header.html` pointing to `assets/gallery.html`
3. The JavaScript event listener will automatically handle the AJAX load

## Future Enhancements

- Add URL routing/history management with `History API`
- Implement loading spinners for better UX
- Add transitions/animations between pages
- Convert to modular ES6 modules
- Add service workers for offline support