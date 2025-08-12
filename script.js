// DOM Elements
const bookmarkForm = document.getElementById('bookmarkForm');
const siteNameInput = document.getElementById('siteNameInput');
const siteUrlInput = document.getElementById('siteUrlInput');
const submitBtn = document.getElementById('submitBtn');
const siteNameErrMsg = document.getElementById('siteNameErrMsg');
const siteUrlErrMsg = document.getElementById('siteUrlErrMsg');
const bookmarksList = document.getElementById('bookmarksList');

// Error messages
const ERROR_MESSAGES = {
    SITE_NAME_REQUIRED: 'Required*',
    SITE_URL_REQUIRED: 'Required*',
    INVALID_URL: 'Please enter a valid URL'
};

// Initialize error messages as hidden
siteNameErrMsg.style.display = 'none';
siteUrlErrMsg.style.display = 'none';

// Event Listeners
bookmarkForm.addEventListener('submit', handleFormSubmit);
siteNameInput.addEventListener('change', handleSiteNameChange);
siteUrlInput.addEventListener('change', handleSiteUrlChange);
siteNameInput.addEventListener('input', handleSiteNameChange);
siteUrlInput.addEventListener('input', handleSiteUrlChange);

/**
 * Handle form submission
 * @param {Event} e - Form submit event
 */
function handleFormSubmit(e) {
    e.preventDefault();
    
    const siteName = siteNameInput.value.trim();
    const siteUrl = siteUrlInput.value.trim();
    
    // Reset error messages
    hideErrorMessages();
    
    // Validate inputs
    let hasErrors = false;
    
    if (!siteName) {
        showErrorMessage(siteNameErrMsg, ERROR_MESSAGES.SITE_NAME_REQUIRED);
        hasErrors = true;
    }
    
    if (!siteUrl) {
        showErrorMessage(siteUrlErrMsg, ERROR_MESSAGES.SITE_URL_REQUIRED);
        hasErrors = true;
    } else if (!isValidUrl(siteUrl)) {
        showErrorMessage(siteUrlErrMsg, ERROR_MESSAGES.INVALID_URL);
        hasErrors = true;
    }
    
    // If no errors, add bookmark
    if (!hasErrors) {
        addBookmark(siteName, siteUrl);
        bookmarkForm.reset();
        hideErrorMessages();
    }
}

/**
 * Handle site name input changes
 */
function handleSiteNameChange() {
    const siteName = siteNameInput.value.trim();
    
    if (!siteName) {
        showErrorMessage(siteNameErrMsg, ERROR_MESSAGES.SITE_NAME_REQUIRED);
    } else {
        hideErrorMessage(siteNameErrMsg);
    }
}

/**
 * Handle site URL input changes
 */
function handleSiteUrlChange() {
    const siteUrl = siteUrlInput.value.trim();
    
    if (!siteUrl) {
        showErrorMessage(siteUrlErrMsg, ERROR_MESSAGES.SITE_URL_REQUIRED);
    } else if (siteUrl && !isValidUrl(siteUrl)) {
        showErrorMessage(siteUrlErrMsg, ERROR_MESSAGES.INVALID_URL);
    } else {
        hideErrorMessage(siteUrlErrMsg);
    }
}

/**
 * Add a new bookmark to the list
 * @param {string} siteName - Name of the site
 * @param {string} siteUrl - URL of the site
 */
function addBookmark(siteName, siteUrl) {
    // Ensure URL has protocol
    const formattedUrl = formatUrl(siteUrl);
    
    // Create list item
    const listItem = document.createElement('li');
    
    // Create anchor element
    const anchor = document.createElement('a');
    anchor.href = formattedUrl;
    anchor.target = '_blank'; // Open in new tab
    anchor.rel = 'noopener noreferrer'; // Security best practice
    anchor.textContent = siteName;
    
    // Add click event to track usage (optional)
    anchor.addEventListener('click', () => {
        console.log(`Bookmark clicked: ${siteName} -> ${formattedUrl}`);
    });
    
    // Append anchor to list item
    listItem.appendChild(anchor);
    
    // Add to bookmarks list
    bookmarksList.appendChild(listItem);
    
    // Optional: Save to localStorage
    saveBookmarksToStorage();
    
    console.log(`Bookmark added: ${siteName} -> ${formattedUrl}`);
}

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean} - True if valid URL
 */
function isValidUrl(url) {
    try {
        // Basic URL validation
        const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
        return urlPattern.test(url);
    } catch (error) {
        return false;
    }
}

/**
 * Format URL to ensure it has protocol
 * @param {string} url - URL to format
 * @returns {string} - Formatted URL with protocol
 */
function formatUrl(url) {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        return 'https://' + url;
    }
    return url;
}

/**
 * Show error message
 * @param {HTMLElement} element - Error message element
 * @param {string} message - Error message text
 */
function showErrorMessage(element, message) {
    element.textContent = message;
    element.style.display = 'block';
}

/**
 * Hide error message
 * @param {HTMLElement} element - Error message element
 */
function hideErrorMessage(element) {
    element.style.display = 'none';
}

/**
 * Hide all error messages
 */
function hideErrorMessages() {
    hideErrorMessage(siteNameErrMsg);
    hideErrorMessage(siteUrlErrMsg);
}

/**
 * Save bookmarks to localStorage
 */
function saveBookmarksToStorage() {
    const bookmarks = [];
    const bookmarkItems = bookmarksList.querySelectorAll('li a');
    
    bookmarkItems.forEach(item => {
        bookmarks.push({
            name: item.textContent,
            url: item.href
        });
    });
    
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

/**
 * Load bookmarks from localStorage
 */
function loadBookmarksFromStorage() {
    const savedBookmarks = localStorage.getItem('bookmarks');
    
    if (savedBookmarks) {
        try {
            const bookmarks = JSON.parse(savedBookmarks);
            bookmarks.forEach(bookmark => {
                addBookmark(bookmark.name, bookmark.url);
            });
        } catch (error) {
            console.error('Error loading bookmarks from storage:', error);
        }
    }
}

/**
 * Clear all bookmarks
 */
function clearAllBookmarks() {
    bookmarksList.innerHTML = '';
    localStorage.removeItem('bookmarks');
}

// Load saved bookmarks on page load
document.addEventListener('DOMContentLoaded', () => {
    loadBookmarksFromStorage();
    
    // Add some sample bookmarks if none exist
    if (bookmarksList.children.length === 0) {
        console.log('No saved bookmarks found. Ready to add new bookmarks!');
    }
});

// Optional: Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to submit form
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        submitBtn.click();
    }
    
    // Escape to clear form
    if (e.key === 'Escape') {
        bookmarkForm.reset();
        hideErrorMessages();
    }
});

// Optional: Add form validation on blur
siteNameInput.addEventListener('blur', handleSiteNameChange);
siteUrlInput.addEventListener('blur', handleSiteUrlChange);

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        handleFormSubmit,
        addBookmark,
        isValidUrl,
        formatUrl,
        showErrorMessage,
        hideErrorMessage
    };
}