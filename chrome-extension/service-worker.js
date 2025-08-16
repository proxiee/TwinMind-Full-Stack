// Service Worker for Real-Time Audio Transcription Extension
// Handles background processing, API calls, and audio handling

// Extension state
let isRecording = false;
let currentTabId = null;
let audioStream = null;
let mediaRecorder = null;
let transcriptionQueue = [];

// Initialize extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('Real-Time Audio Transcription Extension installed');
  
  // Set up side panel
  if (chrome.sidePanel) {
    chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
  }
});

// Handle extension action click
chrome.action.onClicked.addListener((tab) => {
  console.log('Extension action clicked for tab:', tab.id);
  // Open side panel when extension icon is clicked
  if (chrome.sidePanel) {
    chrome.sidePanel.open({ tabId: tab.id });
  }
});

// Handle messages from sidepanel and content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Service worker received message:', message);
  
  switch (message.type) {
    case 'START_RECORDING':
      handleStartRecording(message.tabId);
      break;
      
    case 'STOP_RECORDING':
      handleStopRecording();
      break;
      
    case 'GET_STATUS':
      sendResponse({
        isRecording,
        currentTabId,
        queueLength: transcriptionQueue.length
      });
      break;
      
    case 'CLEAR_TRANSCRIPT':
      transcriptionQueue = [];
      sendResponse({ success: true });
      break;
      
    default:
      console.warn('Unknown message type:', message.type);
  }
  
  return true; // Keep message channel open for async responses
});

// Handle tab audio capture
async function handleStartRecording(tabId) {
  try {
    console.log('Starting recording for tab:', tabId);
    
    // Request tab capture
    const stream = await chrome.tabCapture.capture({
      audio: true,
      video: false
    });
    
    if (!stream) {
      throw new Error('Failed to capture tab audio');
    }
    
    audioStream = stream;
    currentTabId = tabId;
    isRecording = true;
    
    // Set up MediaRecorder for audio processing
    setupMediaRecorder(stream);
    
    // Notify sidepanel of successful start
    notifySidepanel('RECORDING_STARTED', { tabId });
    
  } catch (error) {
    console.error('Error starting recording:', error);
    notifySidepanel('RECORDING_ERROR', { error: error.message });
  }
}

// Stop recording
function handleStopRecording() {
  console.log('Stopping recording');
  
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
  }
  
  if (audioStream) {
    audioStream.getTracks().forEach(track => track.stop());
    audioStream = null;
  }
  
  isRecording = false;
  currentTabId = null;
  
  notifySidepanel('RECORDING_STOPPED', {});
}

// Set up MediaRecorder for audio processing
function setupMediaRecorder(stream) {
  const options = {
    mimeType: 'audio/webm;codecs=opus',
    audioBitsPerSecond: 16000
  };
  
  try {
    mediaRecorder = new MediaRecorder(stream, options);
    
    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        processAudioChunk(event.data);
      }
    };
    
    mediaRecorder.onstart = () => {
      console.log('MediaRecorder started');
    };
    
    mediaRecorder.onstop = () => {
      console.log('MediaRecorder stopped');
    };
    
    mediaRecorder.onerror = (event) => {
      console.error('MediaRecorder error:', event.error);
      notifySidepanel('RECORDING_ERROR', { error: event.error.message });
    };
    
    // Start recording in chunks (30 seconds)
    mediaRecorder.start(30000);
    
  } catch (error) {
    console.error('Error setting up MediaRecorder:', error);
    // Fallback to default options
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        processAudioChunk(event.data);
      }
    };
    mediaRecorder.start(30000);
  }
}

// Process audio chunk for transcription
async function processAudioChunk(audioBlob) {
  try {
    console.log('Processing audio chunk, size:', audioBlob.size);
    
    // Convert blob to base64 for API
    const base64Audio = await blobToBase64(audioBlob);
    
    // Add to transcription queue
    transcriptionQueue.push({
      id: Date.now(),
      audio: base64Audio,
      timestamp: new Date().toISOString()
    });
    
    // Process transcription
    await transcribeAudio(base64Audio);
    
  } catch (error) {
    console.error('Error processing audio chunk:', error);
  }
}

// Convert blob to base64
function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// Transcribe audio using API
async function transcribeAudio(base64Audio) {
  try {
    // TODO: Implement transcription API calls
    // For now, just log the audio data
    console.log('Transcribing audio chunk, length:', base64Audio.length);
    
    // Simulate transcription result
    const mockTranscription = {
      text: `[${new Date().toLocaleTimeString()}] Audio chunk transcribed`,
      confidence: 0.95,
      timestamp: new Date().toISOString()
    };
    
    // Send transcription to sidepanel
    notifySidepanel('TRANSCRIPTION_RESULT', mockTranscription);
    
  } catch (error) {
    console.error('Error transcribing audio:', error);
    notifySidepanel('TRANSCRIPTION_ERROR', { error: error.message });
  }
}

// Notify sidepanel of events
function notifySidepanel(type, data) {
  chrome.runtime.sendMessage({
    type,
    data,
    timestamp: new Date().toISOString()
  }).catch(error => {
    console.warn('Failed to send message to sidepanel:', error);
  });
}

// Handle extension startup
chrome.runtime.onStartup.addListener(() => {
  console.log('Extension started');
});

// Handle extension update
chrome.runtime.onUpdateAvailable.addListener(() => {
  console.log('Extension update available');
  chrome.runtime.reload();
});
