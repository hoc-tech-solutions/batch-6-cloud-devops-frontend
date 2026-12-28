# Gemini Chat Application UI

A modern, ChatGPT-like frontend application built with React 18+, TypeScript, and Tailwind CSS. This project provides a full-featured chat interface with real-time messaging, conversation management, and a responsive design.

## Features

✅ **Modern UI** - ChatGPT-inspired design with dark mode  
✅ **Real-time Chat** - Send and receive messages with AI responses  
✅ **Conversation Management** - Create, switch, and delete conversations  
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile  
✅ **Markdown Support** - AI responses with markdown rendering  
✅ **Code Highlighting** - Syntax highlighting for code blocks  
✅ **TypeScript** - Full type safety throughout the application  
✅ **Tailwind CSS** - Utility-first styling with custom dark theme  

## Tech Stack

- **Frontend Framework**: React 18+
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Markdown**: React Markdown

## Project Structure

```
frontend/
├── src/
│   ├── App.tsx                 # Main app component
│   ├── main.tsx               # Entry point
│   ├── pages/
│   │   └── ChatPage.tsx        # Main chat page
│   ├── components/
│   │   ├── Sidebar.tsx         # Left sidebar with chat history
│   │   ├── ChatArea.tsx        # Main chat area wrapper
│   │   ├── MessageList.tsx     # Message display area
│   │   ├── MessageItem.tsx     # Individual message component
│   │   └── ChatInput.tsx       # Message input area
│   ├── hooks/
│   │   └── useChat.ts          # Chat state management hook
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   ├── utils/
│   │   └── api.ts              # API client configuration
│   ├── styles/
│   │   └── globals.css         # Global styles
│   └── index.css               # Tailwind CSS imports
├── .env                        # Environment variables
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies and scripts
```

## Installation

### Prerequisites
- Node.js 16+ and npm

### Setup

1. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Configure environment**
   ```bash
   # Update .env with your API endpoint
   VITE_API_URL=http://localhost:5000
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:5173`

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Component Overview

### Sidebar
- **File**: `src/components/Sidebar.tsx`
- Displays chat history and conversation management
- Features:
  - New chat button
  - Conversation list with delete functionality
  - Mobile-responsive hamburger menu
  - Search/filter conversations (ready for implementation)

### ChatArea
- **File**: `src/components/ChatArea.tsx`
- Main chat interface container
- Combines MessageList and ChatInput
- Handles error display and loading states

### MessageList
- **File**: `src/components/MessageList.tsx`
- Displays all messages in a conversation
- Features:
  - Auto-scroll to latest message
  - Empty state display
  - Loading animation (typing indicator)
  - Markdown rendering support

### MessageItem
- **File**: `src/components/MessageItem.tsx`
- Individual message display
- Features:
  - User vs AI message styling
  - Markdown rendering
  - Code syntax highlighting
  - Copy-to-clipboard functionality

### ChatInput
- **File**: `src/components/ChatInput.tsx`
- Message input field
- Features:
  - Multi-line text input with auto-resize
  - Send button with keyboard shortcut
  - Enter to send, Shift+Enter for new line
  - Disabled state during loading

## Hooks

### useChat
- **File**: `src/hooks/useChat.ts`
- Central state management hook
- Manages:
  - Conversations list
  - Current conversation
  - Messages
  - Loading and error states
  - API communication

**Methods**:
- `sendMessage(message: string)` - Send a message
- `loadConversation(id: string)` - Load a specific conversation
- `newChat()` - Start a new conversation
- `deleteConversation(id: string)` - Delete a conversation
- `loadConversations()` - Fetch all conversations

## API Integration

The application communicates with a backend API using Axios. API configuration is in `src/utils/api.ts`.

### Expected API Endpoints

```
POST /api/chat/send
  Payload: { conversationId: string | null, message: string }
  Response: { conversationId: string, message: { content: string, sender: 'ai' } }

GET /api/conversations
  Response: Conversation[]

GET /api/conversations/:id
  Response: Conversation

DELETE /api/conversations/:id
  Response: { success: boolean }

PATCH /api/conversations/:id
  Payload: { title: string }
  Response: Conversation
```

## Styling

The project uses Tailwind CSS v4 with custom theme colors:

### Custom Colors
- **dark-50 to dark-900**: Dark theme color palette
- **blue-600**: Primary accent color

### Responsive Breakpoints
- **sm**: 640px (mobile)
- **md**: 768px (tablet)
- **lg**: 1024px (desktop)

### Custom Animations
- **typing**: Animated typing indicator

## Configuration

### Environment Variables
```bash
# Backend API URL
VITE_API_URL=http://localhost:5000
```

### TypeScript
- **Target**: ES2023
- **JSX**: React JSX
- **Module**: ESNext

## Development Guide

### Adding a New Feature

1. **Create components** in `src/components/`
2. **Define types** in `src/types/index.ts`
3. **Add API methods** in `src/utils/api.ts`
4. **Update useChat hook** if state management needed
5. **Style with Tailwind** classes

### Code Style

- Use TypeScript for type safety
- Prefer functional components
- Use React hooks for state management
- Keep components small and focused
- Use descriptive variable names

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Lazy message rendering for large conversations
- Virtualized message list (ready for implementation)
- Memoized components to prevent unnecessary re-renders
- Tailwind CSS purging in production

## Future Enhancements

- [ ] Message search/filter
- [ ] Conversation naming/editing
- [ ] User settings/preferences
- [ ] Message editing/deletion
- [ ] Typing indicators
- [ ] User presence indicators
- [ ] Message reactions/voting
- [ ] File upload support
- [ ] Voice messages
- [ ] Dark/light theme toggle

## Troubleshooting

### Dev Server Not Starting
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Build Errors
```bash
# Clear build cache
rm -rf dist .vite
npm run build
```

### TypeScript Errors
```bash
# Rebuild TypeScript
npx tsc --noEmit
```

## Learn More

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)
- [Axios Documentation](https://axios-http.com/docs/intro)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Last Updated**: 2026-12-09  
**Version**: 1.0.0
