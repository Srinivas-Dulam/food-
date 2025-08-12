# Bookmark Maker – Developer Documentation

Welcome to the **Bookmark Maker** project!  This document provides a complete reference for every public API, function, and UI component exposed by the application, along with practical examples and usage guidelines.

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Quick-start](#quick-start)
3. [Application Architecture](#application-architecture)
4. [Public JavaScript APIs](#public-javascript-apis)
5. [UI Components](#ui-components)
6. [CSS Style-guide](#css-style-guide)
7. [Examples](#examples)
8. [FAQ](#faq)

---

## Project Overview
**Bookmark Maker** is a lightweight, client-side web application that lets users store, validate and navigate to their favourite sites.  The app demonstrates DOM manipulation, form validation and persistent storage via **LocalStorage**.

---

## Quick-start
```bash
# 1. Clone repository
$ git clone <repo-url>
$ cd bookmark-maker

# 2. Launch a local http server (Python ≥3.8)
$ python -m http.server 8000  # then open http://localhost:8000 in a browser
```
The application is pure HTML/CSS/JS with **zero build-steps**.

---

## Application Architecture
```
bookmark-maker/
├── index.html          # root document & shell component
├── css/
│   └── styles.css      # colour palette & layout helpers
├── js/
│   ├── bookmark.js     # Bookmark domain object
│   ├── storage.js      # LocalStorage wrapper
│   ├── ui.js           # Presentational helpers
│   └── main.js         # bootstrap file – wiring & event listeners
└── DOCUMENTATION.md    # ← you are here
```

All JavaScript modules are **ES2020** compliant and are imported via `<script type="module">`.

---

## Public JavaScript APIs
Below are the APIs intended for consumption by other modules or potential unit-tests.  All other functions are considered internal.

### 1. `class Bookmark`
| Method | Parameters | Returns | Description |
|--------|------------|---------|-------------|
| `constructor(name, url)` | `name: string`, `url: string` | `Bookmark` | Creates an immutable bookmark instance. Throws if arguments fail validation. |
| `toJSON()` | – | `object` | Plain object representation suitable for `JSON.stringify`. |

Usage:
```javascript
import { Bookmark } from './js/bookmark.js';

const bm = new Bookmark('Cursor', 'https://cursor.sh');
console.log(bm.toJSON());
```

---

### 2. `Storage` (singleton)
A thin wrapper around `localStorage` providing **namespaced** read/write operations.

| Method | Signature | Description |
|--------|-----------|-------------|
| `getAll()` | `(): Bookmark[]` | Return every stored bookmark or empty array. |
| `save(bookmark)` | `(bookmark: Bookmark): void` | Persist a bookmark (duplicates are ignored by URL). |
| `remove(url)` | `(url: string): void` | Delete bookmark by its URL. |

Example:
```javascript
import Storage from './js/storage.js';

Storage.save(new Bookmark('Google', 'https://google.com'));
console.log(Storage.getAll());
```

---

### 3. `UI` helpers
`ui.js` exposes a minimal surface for manipulating the DOM.

| Function | Parameters | Purpose |
|----------|------------|---------|
| `renderBookmarks(list)` | `list: Bookmark[]` | Paint bookmarks list inside the `<ul id="bookmarksList">`. |
| `showError(inputId, message)` | `inputId: string`, `message: string` | Display validation error below an input field. |
| `clearError(inputId)` | `inputId: string` | Hide the error paragraph attached to an input. |

---

## UI Components

### 1. Greeting Banner
```html
<header class="banner">
  <p>Hello</p>
  <h1>Jane Doe</h1>
</header>
```
*Highlights the logged user; styled with the primary brand colour `#2d3a8c`.*

### 2. Bookmark Form
```html
<form id="bookmarkForm" novalidate>
  <label for="siteNameInput">Site Name</label>
  <input id="siteNameInput" placeholder="Enter site name" />
  <p id="siteNameErrMsg" class="error"></p>

  <label for="siteUrlInput">Site URL</label>
  <input id="siteUrlInput" placeholder="Enter site URL" />
  <p id="siteUrlErrMsg" class="error"></p>

  <button id="submitBtn" type="submit">Submit</button>
</form>
```

### 3. Bookmarks List
```html
<ul id="bookmarksList" class="bookmarks"></ul>
```
Each list-item is generated dynamically:
```html
<li>
  <a href="https://cursor.sh" target="_blank" rel="noopener noreferrer">Cursor</a>
  <button class="remove" data-url="https://cursor.sh">✕</button>
</li>
```

---

## CSS Style-guide
All tokens below are declared as **CSS Custom Properties** in `:root` for maximum reusability.

### Colours
| Purpose | Token | Hex |
|---------|-------|-----|
| Primary background | `--clr-primary` | `#2d3a8c` |
| Card / body background | `--clr-surface` | `#ffffff` |
| Muted background | `--clr-muted` | `#f5f7fa` |
| Banner gradient-stop | `--clr-banner` | `#21396c` |
| Body text | `--clr-text` | `#323f4b` |
| Inverted text | `--clr-text-light` | `#ffffff` |
| Secondary text | `--clr-text-subtle` | `#7b8794` |
| Error text | `--clr-danger` | `#dc3545` |
| Hairline border | `--clr-border` | `#cbd2d9` |
| Panel border | `--clr-border-light` | `#e4e7eb` |

### Typography
* **Base font-family:** `Roboto, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
* **Font-sizes** follow a 1.125 scale: `0.875rem`, `1rem`, `1.125rem`, `1.266rem`, …

---

## Examples

### Add a new bookmark from code
```javascript
import { Bookmark } from './js/bookmark.js';
import Storage from './js/storage.js';
import { renderBookmarks } from './js/ui.js';

const bm = new Bookmark('MDN', 'https://developer.mozilla.org');
Storage.save(bm);
renderBookmarks(Storage.getAll());
```

### Handling form submission (excerpt from `main.js`)
```javascript
import Storage from './js/storage.js';
import { Bookmark } from './js/bookmark.js';
import { renderBookmarks, showError, clearError } from './js/ui.js';

const form = document.getElementById('bookmarkForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.siteNameInput.value.trim();
  const url  = form.siteUrlInput.value.trim();

  // Simple validation
  if (!name) return showError('siteNameInput', 'Required*');
  if (!url)  return showError('siteUrlInput',  'Required*');

  Storage.save(new Bookmark(name, url));
  clearError('siteNameInput');
  clearError('siteUrlInput');
  form.reset();
  renderBookmarks(Storage.getAll());
});
```

---

## FAQ
**Q:** _Does the app work offline?_
> Yes, because all data is stored in LocalStorage and no external requests are needed after first load.

**Q:** _Can I import the Storage module into Node.js?_  
> The module relies on the `window` global, therefore it is browser-only.  A polyfill would be required in Node.


---

Happy bookmarking! 🎉