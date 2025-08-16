// Content Script for Real-Time Audio Transcription Extension
// Minimal usage for tab interaction as required

console.log('Real-Time Audio Transcription content script loaded');

// Listen for messages from the extension
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('Content script received message:', message);
    
    switch (message.type) {
        case 'GET_TAB_INFO':
            // Send current tab information back
            sendResponse({
                url: window.location.href,
                title: document.title,
                timestamp: new Date().toISOString()
            });
            break;
            
        case 'CHECK_AUDIO_AVAILABLE':
            // Check if there's audio playing on the page
            const audioElements = document.querySelectorAll('audio, video');
            const hasAudio = Array.from(audioElements).some(el => 
                !el.paused && !el.muted && el.volume > 0
            );
            
            sendResponse({
                hasAudio,
                audioElementsCount: audioElements.length,
                timestamp: new Date().toISOString()
            });
            break;
            
        default:
            console.log('Unknown message type in content script:', message.type);
    }
    
    return true; // Keep message channel open for async responses
});

// Notify extension when page loads
chrome.runtime.sendMessage({
    type: 'PAGE_LOADED',
    data: {
        url: window.location.href,
        title: document.title,
        timestamp: new Date().toISOString()
    }
});

// Monitor for audio events (optional enhancement)
document.addEventListener('play', (event) => {
    if (event.target.tagName === 'AUDIO' || event.target.tagName === 'VIDEO') {
        chrome.runtime.sendMessage({
            type: 'AUDIO_STARTED',
            data: {
                elementType: event.target.tagName,
                src: event.target.src,
                timestamp: new Date().toISOString()
            }
        });
    }
});

document.addEventListener('pause', (event) => {
    if (event.target.tagName === 'AUDIO' || event.target.tagName === 'VIDEO') {
        chrome.runtime.sendMessage({
            type: 'AUDIO_PAUSED',
            data: {
                elementType: event.target.tagName,
                src: event.target.src,
                timestamp: new Date().toISOString()
            }
        });
    }
});
