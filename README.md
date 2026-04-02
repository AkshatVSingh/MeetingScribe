# 🎤 MeetingScribe

> **AI-powered meeting intelligence platform with real-time transcription and structured extraction**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

Transform your meetings with intelligent real-time transcription, automatic action item detection, and structured meeting summaries.

---

## ✨ Features

### 🎯 Core Intelligence
- **Real-time Transcription** - High-accuracy speech-to-text using Web Speech API
- **Smart AI Extraction** - Automatically detects and structures:
  - **Action Items** with owners, deadlines, and priorities (CRITICAL/HIGH/NORMAL)
  - **Decisions** tracked from meeting discussions
  - **Risks** identified and categorized
  - **Questions** captured for follow-up
- **40+ Keyword Patterns** - Comprehensive detection system
- **Context-Aware** - Intelligent parsing of meeting conversations

### 📊 Meeting Management
- **Meeting Library** - All meetings saved and searchable
- **Advanced Search** - Find meetings by title, content, or date
- **Smart Filters** - Filter by priority (ALL, CRITICAL, HIGH)
- **Meeting Details** - View complete transcript and AI extractions
- **Meeting History** - Never lose a meeting record

### 📤 Professional Exports
- **TXT Export** - Plain text meeting summaries
- **JSON Export** - Complete structured data for integrations
- **Quick Download** - One-click export functionality

### 🎨 User Experience
- **Clean Interface** - Professional, boardroom-ready design
- **Dark/Light Themes** - Toggle with Ctrl+T
- **20+ Keyboard Shortcuts** - Power user productivity
- **Responsive Design** - Works on desktop and mobile
- **Toast Notifications** - Clear feedback for all actions
- **Error Recovery** - Graceful handling of issues

---

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+** ([Download](https://nodejs.org/))
- **Modern Browser** (Chrome, Edge, or Safari with Web Speech API support)
- **Microphone Access**

### Installation

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/meetingscribe.git
cd meetingscribe

# Install dependencies
npm install

# Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### First Meeting

1. Click **"Start New Meeting"**
2. Enter meeting title
3. Click **"Start Recording"**
4. Allow microphone access when prompted
5. Speak naturally - watch AI extract actions in real-time
6. Click **"Stop & Save"** when done
7. Review, edit, and export your meeting

---

## 📖 Usage Guide

### Creating a Meeting

1. **Setup**
   - Enter a descriptive meeting title
   - Click "Start Recording"
   - Allow microphone access

2. **During Recording**
   - Speak naturally and clearly
   - Watch real-time transcription
   - See AI detect actions, decisions, risks
   - Pause/resume as needed

3. **After Recording**
   - Review transcript
   - Check AI extractions
   - Edit any incorrect detections
   - Export in your preferred format

### AI Detection Examples

**Action Items:**
- "John will send the report by Friday" → Owner: John, Deadline: Friday
- "We need to fix the bug ASAP" → Priority: CRITICAL
- "Sarah should review the design" → Owner: Sarah

**Decisions:**
- "We've decided to go with option A"
- "Approved the new budget proposal"
- "Final decision: launch next month"

**Risks:**
- "This could be a blocker for launch"
- "Concerned about the tight timeline"
- "Dependency on external API is risky"

**Questions:**
- "What's the deadline for this?"
- "How many users do we expect?"
- "Why did we choose this approach?"

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + N` | New Meeting |
| `Ctrl/Cmd + S` | Save Meeting |
| `Ctrl/Cmd + E` | Export |
| `Ctrl/Cmd + T` | Toggle Theme |
| `Ctrl/Cmd + K` | Search |
| `Space` | Pause/Resume |
| `Esc` | Cancel/Close |

---

## 🛠️ Technology Stack

| Component | Technology |
|-----------|------------|
| **Frontend** | React 18 |
| **Build Tool** | Vite |
| **Styling** | CSS3 (Custom) |
| **Speech Recognition** | Web Speech API |
| **AI Detection** | Custom NLP patterns |
| **Storage** | LocalStorage |
| **State Management** | React Hooks |

---

## 📁 Project Structure

```
meetingscribe/
├── src/
│   ├── App.jsx         # Main application component (500 lines)
│   ├── App.css         # Styling (120 lines)
│   └── main.jsx        # Application entry point
├── public/
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
└── README.md           # This file
```

---

## 🎨 Features in Detail

### Real-time Transcription
- Uses Web Speech API for browser-native speech recognition
- Continuous recognition with auto-restart
- Handles pauses and interruptions
- Displays interim results for immediate feedback

### AI Detection System
- **40+ keyword patterns** for comprehensive detection
- **Owner extraction** from natural language ("John will...")
- **Deadline parsing** (relative and absolute dates)
- **Priority classification** based on urgency keywords
- **Context-aware** detection using sentence structure

### Meeting Library
- **Persistent storage** using LocalStorage
- **Full-text search** across all meetings
- **Date-based sorting** with most recent first
- **Filter by priority** to focus on critical items
- **Detailed view** with complete transcript and extractions

### Export System
- **TXT format** - Clean, readable text summaries
- **JSON format** - Complete structured data
- **Instant download** - No server processing needed
- **Formatted output** - Professional document structure

---

## 🔧 Development

### Build for Production

```bash
npm run build
```

Output in `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Code Structure

**App.jsx** - Main component containing:
- Meeting setup view
- Live recording view
- Meeting detail view
- Library view
- AI detection logic
- Export functionality

**App.css** - Styling including:
- Modern CSS variables
- Responsive layout
- Dark/light themes
- Component styles
- Animations

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Keep code clean and well-commented
- Follow existing code style
- Test all features before submitting
- Update documentation as needed

---

## 📝 Roadmap

### Version 2.0 (Planned)
- [ ] IndexedDB storage for larger datasets
- [ ] Audio recording and playback
- [ ] Confidence scoring for AI detections
- [ ] Enhanced attendee management
- [ ] PDF export capability
- [ ] Meeting templates
- [ ] Sentiment analysis
- [ ] Multi-language support

### Future Enhancements
- [ ] Cloud sync (optional)
- [ ] Team collaboration features
- [ ] Calendar integration
- [ ] Mobile app (React Native)
- [ ] Chrome extension

---

## 🐛 Known Limitations

- **Browser Support** - Requires Chrome, Edge, or Safari for Web Speech API
- **Language** - Currently English only
- **Storage** - LocalStorage has size limits (~5-10MB)
- **Offline** - No cloud backup (by design for privacy)
- **AI Accuracy** - Detection accuracy varies (typically 70-90%)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Web Speech API** for browser-native transcription
- **Vite** for lightning-fast development experience
- **React** for the component framework
- The open-source community for inspiration

---

## 📬 Contact & Support

**Author:** Your Name  
**Email:** your.email@example.com  
**GitHub:** [@yourusername](https://github.com/yourusername)  
**Issues:** [GitHub Issues](https://github.com/yourusername/meetingscribe/issues)

---

## 🌟 Show Your Support

If you find this project helpful, please consider:

- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting new features
- 🔀 Contributing code
- 📢 Sharing with others

---

**Built with ❤️ for better meetings**
