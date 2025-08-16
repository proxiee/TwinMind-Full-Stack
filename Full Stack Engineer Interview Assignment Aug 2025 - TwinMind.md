# **Chrome Extension: Real-Time Audio Transcription**

## **Project Overview**

Build a Chrome extension that captures audio from browser tabs and provides real-time transcription with a user-friendly sidepanel interface.

## **Core Features**

### **1\. Sidepanel Interface**

* **Primary Controls**: Start/stop recording buttons with clear visual states  
* **Live Transcription Display**: Real-time text updates with auto-scroll  
* **Status Indicators**: Recording state, connection status, and error notifications  
* **Meeting Timer**: Display current session duration  
* **Export Functionality**: Copy transcript to clipboard or download as text/JSON

### **2\. Audio Capture System**

* **Tab Audio Capture**: Primary focus on capturing audio from the active browser tab  
* **Multi-source Support** (Bonus):  
  * Capture audio from inactive tabs  
  * Optional microphone input capture  
  * Channel labeling (Tab Audio vs Microphone)  
* **Processing Options**:  
  * **Streaming Mode**: Real-time audio streaming for instant transcription  
  * **Chunked Mode**: 30-second audio segments for batch processing  
  * Automatic fallback between modes based on connection quality

### **3\. Transcription Integration**

* **API Selection**: Recommended APIs in order of preference:  
  * Google Cloud Speech-to-Text (Gemini integration)  
  * OpenAI Whisper API  
  * Deepgram API  
  * Fireworks API

### **4\. Reliability & Performance**

* **Error Handling**:  
  * Automatic retry logic with exponential backoff  
  * Graceful degradation when APIs are unavailable  
  * User-friendly error messages with suggested actions  
* **Offline Capabilities** (Bonus):  
  * Local audio buffering during connection loss  
  * Automatic sync when connection restored  
  * Queue management for failed requests  
* **Performance Optimization**:  
  * Minimal CPU usage through efficient audio processing  
  * Memory management for long recording sessions  
  * Background processing to avoid UI blocking

## **Technical Requirements**

### **Browser Compatibility**

* **Primary Target**: Google Chrome (latest version)  
* **Minimum Version**: Chrome 88+ (required for getDisplayMedia API)

### **Permissions & Security**

* **Required Permissions**:  
  * `tabCapture` \- For capturing tab audio  
  * `activeTab` \- For accessing current tab information  
  * `sidePanel` \- For sidepanel interface  
  * `storage` \- For saving transcripts and settings  
* **Optional Permissions**:  
  * `microphone` \- If microphone capture is implemented  
  * `background` \- For offline buffering functionality

### **Architecture Requirements**

* **Manifest Version**: V3 (required for modern Chrome extensions)  
* **Service Worker**: For background processing and API calls  
* **Content Scripts**: Minimal usage, primarily for tab interaction  
* **Sidepanel**: Primary user interface

## **User Experience**

### **Interface Design**

* **Clean, Minimal Layout**: Focus on transcription content  
* **Real-time Updates**: Smooth text streaming without jarring jumps  
* **Timestamp Integration**: Show time markers at configurable intervals  
* **Visual Feedback**: Clear indicators for recording, processing, and error states  
* **Accessibility**: Keyboard navigation and screen reader support

### **Workflow**

1. User opens sidepanel  
2. Grants necessary permissions (one-time setup)  
3. Clicks start recording  
4. Real-time transcription appears with timestamps  
5. User can pause/resume or stop recording  
6. Export options available during and after recording

## **Development Guidelines**

### **Error Handling Standards**

* All API failures must have user-friendly messages  
* Automatic retry attempts (max 3\) with progressive delays  
* Fallback options when primary transcription service fails  
* Comprehensive logging for debugging

## **API Integration Details**

### **Recommended: Google Gemini/Speech-to-Text**

* **Advantages**: Free tier available, good accuracy, streaming support

## **Submission Requirements**

### **1\. Code Repository**

* **GitHub Repository**: Public repo with clear README  
* **Documentation**: Setup instructions, API key configuration  
* **Code Quality**: ESLint configuration, proper commenting  
* **Demo Video**: 2-3 minute walkthrough of functionality

### **2\. Backend Services (if applicable)**

* **Deployment**: Live backend on Heroku, Vercel, or similar  
* **Environment Setup**: Clear documentation of required variables  
* **Health Endpoints**: Basic monitoring and status endpoints

### **3\. Chrome Extension Package**

* **Zip File**: Complete extension ready for Chrome Web Store  
* **Distribution**: Share via Google Drive, Dropbox, or GitHub releases  
* **Installation Guide**: Step-by-step setup instructions

### **4\. Additional Deliverables**

* **Architecture Diagram**: Visual representation of component interaction  
* **Performance Report**: Memory and CPU usage statistics  
* **Known Limitations**: Current constraints and future improvement areas

## **Success Criteria**

### **Minimum Viable Product (MVP)**

* ✅ Captures audio from active browser tab  
* ✅ Real-time or Real-time like transcription display in sidepanel  
* ✅ Start/stop recording controls  
* ✅ Basic error handling and user feedback  
* ✅ Export/Copy transcript functionality

### **Excellent Implementation**

* ✅ All MVP features plus:  
* ✅ Multi-tab audio capture  
* ✅ Channel labeling (tab vs microphone)  
* ✅ Offline buffering capability  
* ✅ Performance optimization  
* ✅ Comprehensive error handling  
* ✅ Professional UI/UX design

If you have any questions please feel free to reach out to [hiring@twinmind.com](mailto:hiring@twinmind.com)  
