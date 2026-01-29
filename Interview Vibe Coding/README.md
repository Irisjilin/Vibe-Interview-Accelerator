# VIBE Interview Answer Generator

A modern PWA for AI-powered interview preparation with resume parsing and company-specific question generation.

## Features

- 📱 **PWA Support** - Install on home screen like a native app
- 📄 **Smart Resume Parsing** - Automatically extract and organize resume information
- 🏢 **Company Folders** - Organize interviews by company
- 🤖 **AI-Powered Answers** - Generate tailored responses based on resume + JD
- 📚 **Question Library** - 9 essential interview questions
- 🎨 **Modern UI** - Lavender purple glassmorphism design
- 💾 **Local Storage** - All data stored locally on your device

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Build**: Vite
- **Icons**: Lucide React
- **PWA**: Vite PWA Plugin

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/           # Page components
├── types/           # TypeScript type definitions
├── utils/           # Helper functions
├── App.tsx          # Main application component
├── index.css        # Global styles
└── main.tsx         # Entry point

public/
├── manifest.json    # PWA manifest
├── sw.ts           # Service worker
└── icons/          # App icons
```

## Key Components

- **ResumeUpload** - File upload and resume parsing
- **ProfileReview** - Review and edit parsed resume data
- **CompanyList** - List and manage company interview folders
- **CompanyDetail** - View JD, interview rounds, and Q&A
- **AnswerCard** - Display AI-generated answers with copy functionality
- **AddCompany** - Create new company interview folder

## Data Storage

All data is stored in browser's localStorage:
- Resume information
- Company interview folders  
- Q&A history and versions

## Color System

- **Primary Purple**: `#7C5CFF`
- **Dark Background**: `#1B0F2B`
- **Accent Pink**: `#F4DDFF`
- **Light**: `#F8F7FF`

## Contributing

Pull requests are welcome. For major changes, please open an issue first.

## License

MIT
