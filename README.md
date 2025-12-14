# MMM-EpicFreeGames

A module for [MagicMirror²](https://github.com/MichMich/MagicMirror) to display current **Free Games** from the **Epic Games Store**.

This module fetches active promotional offers from the Epic Games Store, filtering for games that are currently 100% free. It displays the game artwork, title, original price (crossed out), and the promotional duration.

## Screenshot

![ScreenShot](https://raw.githubusercontent.com/maulik882/MMM-EpicFreeGames/main/screenshot.png)
*(Example screenshot - Please add an actual screenshot later)*

## Features

*   **Real-time Data**: Fetches directly from the Epic Games Store API.
*   **Zero Dependencies**: No `npm install` required! Uses native Node.js fetch.
*   **Region Support**: Configure your `country` and `locale` to see prices in your local currency (e.g., ₹ INR).
*   **Clean UI**: Displays a beautiful card with game art, "Free Now" status, and expiry date.

## Installation

1.  Navigate to your MagicMirror `modules` directory:
    ```bash
    cd ~/MagicMirror/modules
    ```

2.  Clone this repository:
    ```bash
    git clone https://github.com/maulik882/MMM-EpicFreeGames.git
    ```

3.  No further installation needed!

## Configuration

Add the module to your `config/config.js` file:

```javascript
{
    module: "MMM-EpicFreeGames",
    position: "top_right",
    config: {
        country: "IN",       // Your country code (e.g., US, IN, GB)
        locale: "en-US",     // Locale for date formatting and language
        updateInterval: 3600000, // How often to check for updates (in ms) - Default: 1 hour
        maxWidth: "350px"    // width of the component
    }
}
```

### Configuration Options

| Option | Description | Type | Default |
|Link|---|---|---|
| `country` | Two-letter country code (ISO 3166-1 alpha-2) to fetch pricing/availability. | `String` | `"IN"` |
| `locale` | Locale string for date formatting and API language. | `String` | `"en-US"` |
| `updateInterval` | Time in milliseconds between API updates. | `Integer` | `3600000` (1 hour) |
| `maxWidth` | CSS Max-width for the module container. | `String` | `"300px"` |

## Credits

*   **Author**: [maulik882](https://github.com/maulik882)
*   **License**: MIT

## Notes

This module uses an undocumented public API endpoint from the Epic Games Store. It may stop working if the API changes.
