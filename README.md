# Bookmark Maker

A modern, responsive web application for creating and managing bookmarks with a clean, user-friendly interface.

## Features

### Core Functionality
- **Add Bookmarks**: Enter site name and URL to create new bookmarks
- **Form Validation**: Real-time validation with error messages
- **Bookmark List**: View all saved bookmarks in a clean list format
- **Click to Visit**: Click any bookmark to open the site in a new tab
- **Persistent Storage**: Bookmarks are saved to localStorage and persist between sessions

### User Interface
- **Modern Design**: Clean, professional interface with Roboto font
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **Color Scheme**: Professional blue color palette with proper contrast
- **Interactive Elements**: Hover effects and smooth transitions

### Technical Features
- **URL Validation**: Ensures valid URL format before adding bookmarks
- **Auto-formatting**: Automatically adds HTTPS protocol if missing
- **Error Handling**: Comprehensive error handling and user feedback
- **Keyboard Shortcuts**: 
  - `Ctrl/Cmd + Enter`: Submit form
  - `Escape`: Clear form

## File Structure

```
bookmark-maker/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and layout
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## Color Palette

### Background Colors
- `#2d3a8c` - Primary blue (greeting section)
- `#ffffff` - White (main content areas)
- `#f5f7fa` - Light gray (page background)
- `#21396c` - Dark blue (submit button)

### Text Colors
- `#323f4b` - Dark gray (main text)
- `#ffffff` - White (text on dark backgrounds)
- `#7b8794` - Medium gray (placeholder text)
- `#dc3545` - Red (error messages)

### Border Colors
- `#cbd2d9` - Light gray (input borders)
- `#e4e7eb` - Very light gray (section borders)

## Usage

1. **Open the Application**: Open `index.html` in a web browser
2. **Add a Bookmark**:
   - Enter a site name in the "SITE NAME" field
   - Enter the site URL in the "SITE URL" field
   - Click "Submit" or press `Ctrl/Cmd + Enter`
3. **Visit Bookmarks**: Click any bookmark in the list to open it in a new tab
4. **Form Validation**: 
   - Both fields are required
   - URL must be in valid format
   - Error messages appear below empty fields

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Local Storage

Bookmarks are automatically saved to the browser's localStorage and will persist between browser sessions. To clear all bookmarks, you can use the browser's developer tools to clear localStorage.

## Development

### Adding New Features
The code is well-structured and documented, making it easy to extend:

- **Add new validation rules** in the `handleFormSubmit` function
- **Modify styling** in `styles.css` using the established color variables
- **Add new functionality** by extending the JavaScript functions

### Testing
The application includes console logging for debugging:
- Bookmark additions are logged
- Bookmark clicks are tracked
- Error states are logged

## License

This project is open source and available under the MIT License. 
