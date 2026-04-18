# HexCode Extension

A Chrome extension that lets you instantly copy the HEX color code of any element's background color via right-click.

## Installation

1. Clone or download this repository
   ```bash
   git clone https://github.com/DivyanshuX9/HexCode-Extension.git
   ```
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer Mode** (toggle in the top-right corner)
4. Click **Load unpacked**
5. Select the `HexCode-Extension` folder

The extension icon will appear in your Chrome toolbar.

## Usage

1. Visit any webpage
2. Hover your mouse over the element whose background color you want
3. Right-click and select **Get HEX Code** from the context menu
4. The HEX code (e.g. `#ff6347`) is automatically copied to your clipboard
5. A toast notification appears in the bottom-right corner confirming the copied value

## How It Works

- Tracks your mouse position continuously
- On right-click, identifies the element under the cursor
- Walks up the DOM tree to find the first non-transparent background color
- Converts the RGB value to HEX and copies it to clipboard

## Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension configuration (permissions, scripts) |
| `background.js` | Registers the context menu and handles click events |
| `content.js` | Detects element color and copies HEX to clipboard |

## Permissions Used

- `contextMenus` — adds the right-click menu option
- `activeTab` — access the current tab
- `scripting` — run scripts on the page
- `clipboardWrite` — copy the HEX code to clipboard
