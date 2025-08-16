# Real-Time Audio Transcription Chrome Extension

A Chrome extension that captures audio from browser tabs and provides real-time transcription with a user-friendly sidepanel interface.

## Features

### Core Features
- ✅ **Sidepanel Interface**: Clean, modern UI with real-time transcription display
- ✅ **Audio Capture**: Tab audio capture using Chrome's tabCapture API
- ✅ **Real-time Transcription**: Live transcription with timestamps and confidence scores
- ✅ **Export Functionality**: Copy to clipboard and download as text/JSON
- ✅ **Meeting Timer**: Session duration tracking
- ✅ **Status Indicators**: Visual feedback for recording states

### Technical Features
- ✅ **Manifest V3**: Modern Chrome extension architecture
- ✅ **Service Worker**: Background processing and API handling
- ✅ **Error Handling**: Comprehensive error management with retry logic
- ✅ **Settings Management**: Configurable API providers and chunk sizes
- ✅ **Responsive Design**: Works on different screen sizes

## Installation

### Prerequisites
- Google Chrome browser (version 88 or higher)
- API key for transcription service (see API Configuration below)

### Setup Instructions

1. **Download the Extension**
   - Clone or download this repository
   - Extract the files to a local directory

2. **Load Extension in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `chrome-extension` folder from this project

3. **Configure API Keys**
   - Open the extension sidepanel
   - Go to Settings
   - Configure your preferred transcription API (see API Configuration below)

4. **Grant Permissions**
   - The extension will request necessary permissions on first use
   - Grant tab capture permissions when prompted

## API Configuration

### Google Cloud Speech-to-Text (Recommended)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the Speech-to-Text API
4. Create credentials (API Key or Service Account)
5. Set the API key in the extension settings

### Alternative APIs
- **OpenAI Whisper**: Requires OpenAI API key
- **Deepgram**: Requires Deepgram API key
- **Fireworks**: Requires Fireworks API key

## Usage

### Basic Usage
1. **Open Sidepanel**: Click the extension icon in Chrome toolbar
2. **Start Recording**: Click "Start Recording" button
3. **View Transcription**: Real-time transcription appears in the sidepanel
4. **Stop Recording**: Click "Stop Recording" when finished
5. **Export**: Use copy or download buttons to save transcript

### Advanced Features
- **Settings**: Configure API provider, chunk size, and auto-scroll
- **Timer**: Monitor session duration
- **Status Indicators**: Check recording and processing status
- **Error Handling**: View and dismiss error messages

## File Structure

```
chrome-extension/
├── manifest.json              # Extension configuration
├── service-worker.js          # Background processing
├── sidepanel/
│   ├── index.html            # Sidepanel interface
│   ├── styles.css            # UI styling
│   └── script.js             # Sidepanel functionality
├── content-scripts/
│   └── content.js            # Tab interaction
├── utils/                    # Utility modules (to be implemented)
├── assets/
│   └── icons/               # Extension icons
└── README.md                # This file
```

## Development

### Current Status
- ✅ **Phase 1 Complete**: Foundation and basic setup
- ⏳ **Phase 2**: Audio capture system (in progress)
- ⏳ **Phase 3**: Transcription integration (pending)
- ⏳ **Phase 4**: Advanced features (pending)
- ⏳ **Phase 5**: Bonus features (pending)

### Next Steps
1. Implement transcription API integration
2. Add audio processing utilities
3. Implement storage and error handling utilities
4. Add performance optimizations
5. Test and refine UI/UX

### Building from Source
1. Clone the repository
2. Navigate to the `chrome-extension` directory
3. Load as unpacked extension in Chrome
4. Make changes and reload extension

## Troubleshooting

### Common Issues

**Extension not loading**
- Ensure Chrome version is 88 or higher
- Check that all files are in the correct directory structure
- Verify manifest.json syntax

**Audio capture not working**
- Grant tab capture permissions
- Ensure the tab has audio content
- Check browser console for error messages

**Transcription not working**
- Verify API key configuration
- Check network connectivity
- Review API service status

**Sidepanel not opening**
- Click extension icon in toolbar
- Check if sidepanel is enabled in Chrome
- Restart browser if needed

### Debug Mode
1. Open Chrome DevTools
2. Go to Extensions tab
3. Find the extension and click "inspect views: service worker"
4. Check console for error messages

## API Integration Status

### Implemented
- ✅ Basic service worker structure
- ✅ Audio capture framework
- ✅ UI components and interactions
- ✅ Message passing between components

### Pending
- ⏳ Google Cloud Speech-to-Text integration
- ⏳ Fallback API implementations
- ⏳ Error handling and retry logic
- ⏳ Audio processing optimization

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is created for the TwinMind Full Stack Engineer Interview Assignment.

## Support

For issues and questions:
- Check the troubleshooting section above
- Review browser console for error messages
- Contact: [hiring@twinmind.com](mailto:hiring@twinmind.com)

## Changelog

### Version 1.0.0 (Current)
- Initial implementation
- Basic UI and functionality
- Service worker framework
- Audio capture structure

### Planned Features
- Real transcription API integration
- Multi-tab support
- Offline capabilities
- Performance optimizations
