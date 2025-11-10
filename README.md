# AI Email Reply Assistant

A Chrome extension that helps you draft professional email replies using AI directly in Gmail.

## Features

- 🤖 **AI-Powered Replies**: Generate professional email responses with a single click
- ✉️ **Gmail Integration**: Seamlessly integrates with Gmail's compose interface
- 🎨 **Native Design**: Matches Gmail's design language for a consistent experience
- ⚡ **Real-time Generation**: Quick AI response generation while you wait
- 🔒 **Secure**: Works with your existing Gmail security settings

## Installation

### From Source (Development)

1. Clone this repository:
   ```bash
   git clone https://github.com/athakre1962000/ai-email-reply-ext.git
   cd ai-email-reply-ext
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable "Developer mode" in the top right corner

4. Click "Load unpacked" and select the extension folder

5. The AI Email Reply Assistant icon should appear in your extensions toolbar

## Usage

1. Open Gmail and compose a new email or reply to an existing email
2. Look for the blue "AI Reply" button next to the Send button
3. Click "AI Reply" to generate a professional response based on the email context
4. The AI-generated reply will be inserted into the compose box
5. Review and edit the response as needed before sending

## Files Structure

```
ai-email-reply-ext/
├── manifest.json          # Extension manifest file
├── content.js            # Main content script for Gmail integration
├── content.css           # Styles for the AI Reply button
├── icon.png              # Extension icon
└── README.md             # This file
```

## Technical Details

### Manifest Version
This extension uses Manifest V3, the latest Chrome extension format.

### Permissions
- `storage`: For storing user preferences
- `activeTab`: For interacting with the current Gmail tab
- Host permissions for Gmail and localhost development server

### API Integration
The extension communicates with an AI service hosted at:
- Production: `https://thawing-journey-18526-cc0a213baf0e.herokuapp.com/api/email/generate`
- Development: `http://localhost:8080/*`

## Development

### Prerequisites
- Google Chrome browser
- Basic knowledge of JavaScript, HTML, and CSS
- Access to the AI email generation API

### Local Development
1. Make changes to the extension files
2. Go to `chrome://extensions/`
3. Click the refresh button on the AI Email Reply Assistant card
4. Test your changes in Gmail

### API Response Format
The AI service expects a POST request with:
```json
{
  "emailContent": "Original email content",
  "tone": "professional"
}
```

## Browser Compatibility
- Google Chrome (Recommended)
- Microsoft Edge (Chromium-based)
- Other Chromium-based browsers

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source. Feel free to use, modify, and distribute as needed.

## Support

If you encounter any issues or have suggestions for improvements, please:
1. Check the browser console for error messages
2. Ensure you're using the latest version of Chrome
3. Verify that Gmail is fully loaded before using the extension
4. Create an issue in this repository with details about the problem

## Changelog

### Version 1.0
- Initial release
- Basic AI reply generation
- Gmail integration
- Professional styling matching Gmail's design

---

**Note**: This extension requires an active internet connection to communicate with the AI service for generating email replies.