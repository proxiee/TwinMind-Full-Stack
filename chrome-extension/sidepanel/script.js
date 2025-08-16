// Sidepanel JavaScript for Real-Time Audio Transcription Extension

class TranscriptionSidepanel {
    constructor() {
        this.isRecording = false;
        this.startTime = null;
        this.timerInterval = null;
        this.transcriptions = [];
        this.currentTabId = null;
        
        this.initializeElements();
        this.bindEvents();
        this.loadSettings();
        this.updateStatus('ready');
    }

    initializeElements() {
        // Control buttons
        this.startBtn = document.getElementById('startBtn');
        this.stopBtn = document.getElementById('stopBtn');
        
        // Status elements
        this.statusDot = document.getElementById('statusDot');
        this.statusText = document.getElementById('statusText');
        
        // Timer
        this.timer = document.getElementById('timer');
        
        // Transcription area
        this.transcriptionContent = document.getElementById('transcriptionContent');
        
        // Control buttons
        this.clearBtn = document.getElementById('clearBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.downloadBtn = document.getElementById('downloadBtn');
        
        // Error handling
        this.errorContainer = document.getElementById('errorContainer');
        this.errorMessage = document.getElementById('errorMessage');
        this.dismissError = document.getElementById('dismissError');
        
        // Settings
        this.apiSelect = document.getElementById('apiSelect');
        this.chunkSize = document.getElementById('chunkSize');
        this.autoScroll = document.getElementById('autoScroll');
    }

    bindEvents() {
        // Recording controls
        this.startBtn.addEventListener('click', () => this.startRecording());
        this.stopBtn.addEventListener('click', () => this.stopRecording());
        
        // Transcription controls
        this.clearBtn.addEventListener('click', () => this.clearTranscript());
        this.copyBtn.addEventListener('click', () => this.copyTranscript());
        this.downloadBtn.addEventListener('click', () => this.downloadTranscript());
        
        // Error handling
        this.dismissError.addEventListener('click', () => this.hideError());
        
        // Settings
        this.apiSelect.addEventListener('change', () => this.saveSettings());
        this.chunkSize.addEventListener('change', () => this.saveSettings());
        this.autoScroll.addEventListener('change', () => this.saveSettings());
        
        // Listen for messages from service worker
        chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
            this.handleServiceWorkerMessage(message);
        });
    }

    async startRecording() {
        try {
            this.updateStatus('processing');
            
            // Get current active tab
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            this.currentTabId = tab.id;
            
            // Send message to service worker to start recording
            await chrome.runtime.sendMessage({
                type: 'START_RECORDING',
                tabId: tab.id
            });
            
            // Update UI
            this.isRecording = true;
            this.startTime = Date.now();
            this.startTimer();
            this.updateButtonStates();
            this.updateStatus('recording');
            
            // Clear placeholder if first time
            if (this.transcriptions.length === 0) {
                this.transcriptionContent.innerHTML = '';
            }
            
        } catch (error) {
            console.error('Error starting recording:', error);
            this.showError('Failed to start recording: ' + error.message);
            this.updateStatus('error');
        }
    }

    async stopRecording() {
        try {
            this.updateStatus('processing');
            
            // Send message to service worker to stop recording
            await chrome.runtime.sendMessage({
                type: 'STOP_RECORDING'
            });
            
            // Update UI
            this.isRecording = false;
            this.stopTimer();
            this.updateButtonStates();
            this.updateStatus('ready');
            
        } catch (error) {
            console.error('Error stopping recording:', error);
            this.showError('Failed to stop recording: ' + error.message);
            this.updateStatus('error');
        }
    }

    startTimer() {
        this.timerInterval = setInterval(() => {
            if (this.startTime) {
                const elapsed = Date.now() - this.startTime;
                const minutes = Math.floor(elapsed / 60000);
                const seconds = Math.floor((elapsed % 60000) / 1000);
                this.timer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
        }, 1000);
    }

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        this.timer.textContent = '00:00';
        this.startTime = null;
    }

    updateButtonStates() {
        this.startBtn.disabled = this.isRecording;
        this.stopBtn.disabled = !this.isRecording;
    }

    updateStatus(status) {
        this.statusDot.className = 'status-dot ' + status;
        
        switch (status) {
            case 'ready':
                this.statusText.textContent = 'Ready';
                break;
            case 'recording':
                this.statusText.textContent = 'Recording';
                break;
            case 'processing':
                this.statusText.textContent = 'Processing';
                break;
            case 'error':
                this.statusText.textContent = 'Error';
                break;
        }
    }

    handleServiceWorkerMessage(message) {
        console.log('Sidepanel received message:', message);
        
        switch (message.type) {
            case 'RECORDING_STARTED':
                this.updateStatus('recording');
                break;
                
            case 'RECORDING_STOPPED':
                this.updateStatus('ready');
                break;
                
            case 'RECORDING_ERROR':
                this.showError('Recording error: ' + message.data.error);
                this.updateStatus('error');
                break;
                
            case 'TRANSCRIPTION_RESULT':
                this.addTranscription(message.data);
                break;
                
            case 'TRANSCRIPTION_ERROR':
                this.showError('Transcription error: ' + message.data.error);
                break;
        }
    }

    addTranscription(transcriptionData) {
        const transcription = {
            id: Date.now(),
            text: transcriptionData.text,
            confidence: transcriptionData.confidence,
            timestamp: transcriptionData.timestamp || new Date().toISOString()
        };
        
        this.transcriptions.push(transcription);
        this.renderTranscription(transcription);
        
        // Auto-scroll if enabled
        if (this.autoScroll.checked) {
            this.scrollToBottom();
        }
    }

    renderTranscription(transcription) {
        const item = document.createElement('div');
        item.className = 'transcription-item new';
        item.dataset.id = transcription.id;
        
        const timestamp = new Date(transcription.timestamp).toLocaleTimeString();
        const confidence = Math.round(transcription.confidence * 100);
        
        item.innerHTML = `
            <div class="transcription-timestamp">${timestamp}</div>
            <div class="transcription-text">${this.escapeHtml(transcription.text)}</div>
            <div class="transcription-confidence">Confidence: ${confidence}%</div>
        `;
        
        this.transcriptionContent.appendChild(item);
        
        // Remove animation class after animation completes
        setTimeout(() => {
            item.classList.remove('new');
        }, 300);
    }

    clearTranscript() {
        this.transcriptions = [];
        this.transcriptionContent.innerHTML = `
            <div class="transcription-placeholder">
                <svg class="placeholder-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <p>Click "Start Recording" to begin transcription</p>
            </div>
        `;
        
        // Send message to service worker to clear queue
        chrome.runtime.sendMessage({ type: 'CLEAR_TRANSCRIPT' });
    }

    async copyTranscript() {
        try {
            const text = this.getTranscriptText();
            await navigator.clipboard.writeText(text);
            this.showTemporaryMessage('Transcript copied to clipboard');
        } catch (error) {
            console.error('Error copying transcript:', error);
            this.showError('Failed to copy transcript');
        }
    }

    downloadTranscript() {
        try {
            const text = this.getTranscriptText();
            const json = JSON.stringify(this.transcriptions, null, 2);
            
            // Create download links
            const textBlob = new Blob([text], { type: 'text/plain' });
            const jsonBlob = new Blob([json], { type: 'application/json' });
            
            const textUrl = URL.createObjectURL(textBlob);
            const jsonUrl = URL.createObjectURL(jsonBlob);
            
            // Download text file
            const textLink = document.createElement('a');
            textLink.href = textUrl;
            textLink.download = `transcript-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.txt`;
            textLink.click();
            
            // Download JSON file
            const jsonLink = document.createElement('a');
            jsonLink.href = jsonUrl;
            jsonLink.download = `transcript-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.json`;
            jsonLink.click();
            
            // Clean up URLs
            URL.revokeObjectURL(textUrl);
            URL.revokeObjectURL(jsonUrl);
            
            this.showTemporaryMessage('Transcript downloaded');
            
        } catch (error) {
            console.error('Error downloading transcript:', error);
            this.showError('Failed to download transcript');
        }
    }

    getTranscriptText() {
        if (this.transcriptions.length === 0) {
            return 'No transcript available';
        }
        
        return this.transcriptions.map(t => {
            const timestamp = new Date(t.timestamp).toLocaleTimeString();
            return `[${timestamp}] ${t.text}`;
        }).join('\n\n');
    }

    scrollToBottom() {
        this.transcriptionContent.scrollTop = this.transcriptionContent.scrollHeight;
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorContainer.style.display = 'block';
    }

    hideError() {
        this.errorContainer.style.display = 'none';
    }

    showTemporaryMessage(message) {
        // Create temporary message element
        const messageEl = document.createElement('div');
        messageEl.className = 'temporary-message';
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 8px 16px;
            border-radius: 4px;
            font-size: 12px;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(messageEl);
        
        // Remove after 3 seconds
        setTimeout(() => {
            messageEl.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.parentNode.removeChild(messageEl);
                }
            }, 300);
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    loadSettings() {
        chrome.storage.sync.get({
            apiProvider: 'google',
            chunkSize: 30,
            autoScroll: true
        }, (items) => {
            this.apiSelect.value = items.apiProvider;
            this.chunkSize.value = items.chunkSize;
            this.autoScroll.checked = items.autoScroll;
        });
    }

    saveSettings() {
        const settings = {
            apiProvider: this.apiSelect.value,
            chunkSize: parseInt(this.chunkSize.value),
            autoScroll: this.autoScroll.checked
        };
        
        chrome.storage.sync.set(settings, () => {
            console.log('Settings saved:', settings);
        });
    }
}

// Initialize the sidepanel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TranscriptionSidepanel();
});

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);
