# Dark Mode Toggle Chrome Extension

A simple Chrome browser extension that allows you to toggle dark mode on any website with just one click.

## Features

-  **One-click dark mode**: Toggle dark mode on any website instantly
-  **Universal compatibility**: Works on any website
-  **Lightweight**: Minimal code with maximum efficiency
-  **Reversible**: Easily switch back to light mode

## How it Works

The extension injects CSS styles into the current webpage to:
- Change background colors to dark (#181818)
- Change text colors to light (#f1f1f1)
- Apply these changes to all elements on the page

## Installation

### From Source (Developer Mode)

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top-right corner)
4. Click "Load unpacked"
5. Select the extension folder
6. The Dark Mode Toggle icon will appear in your browser toolbar

### Files Structure

```
├── manifest.json    # Extension configuration
├── popup.html       # Extension popup interface
├── popup.js         # Main functionality
├── icon.png         # Extension icon
└── README.md        # This file
```

## Usage

1. Navigate to any website
2. Click the Dark Mode Toggle extension icon in your browser toolbar
3. Click the "Toggle Dark Mode" button
4. The current page will switch to dark mode
5. Click the button again to return to light mode

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Permissions**: 
  - `activeTab`: Access to the currently active tab
  - `scripting`: Ability to inject scripts into web pages
- **Popup Interface**: Clean, minimal design with toggle button

## Browser Support

- Chrome (Manifest V3)
- Chromium-based browsers (Edge, Brave, etc.)

## Development

The extension uses Chrome Extension API v3 with:
- `chrome.tabs.query()` to get the active tab
- `chrome.scripting.executeScript()` to inject dark mode styles
- DOM manipulation to toggle styles on all page elements

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test the extension
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Version History

- **v1.0**: Initial release with basic dark mode toggle functionality
