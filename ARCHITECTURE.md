# Architecture Overview

## Application Structure

```
┌─────────────────────────────────────────────────────────────┐
│                     React Application                        │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                      ChatPage                           │ │
│  │  (Main container orchestrating all components)         │ │
│  └────────────────────────────────────────────────────────┘ │
│           ↓                                    ↓             │
│  ┌──────────────────┐              ┌──────────────────────┐ │
│  │   Sidebar.tsx    │              │    ChatArea.tsx      │ │
│  ├──────────────────┤              ├──────────────────────┤ │
│  │ • New Chat btn   │              │  MessageList.tsx     │ │
│  │ • Conversation   │              │  ├─ MessageItem.tsx  │ │
│  │   list           │              │  ├─ MessageItem.tsx  │ │
│  │ • Delete handler │              │  └─ [Auto-scroll]    │ │
│  │ • Mobile toggle  │              │                      │ │
│  │ • Search ready   │              │  ChatInput.tsx       │ │
│  └──────────────────┘              │  └─ [Keyboard UI]    │ │
│           │                        │                      │ │
│           └────────────────────────┴──────────────────────┘ │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │             Custom Hook: useChat()                      │ │
│  │                                                         │ │
│  │  State:                                                 │ │
│  │  • currentConversationId: string | null               │ │
│  │  • conversations: Conversation[]                       │ │
│  │  • currentConversation: Conversation | undefined       │ │
│  │  • loading: boolean                                    │ │
│  │  • error: string | null                               │ │
│  │                                                         │ │
│  │  Methods:                                               │ │
│  │  • sendMessage(message: string)                        │ │
│  │  • loadConversation(id: string)                        │ │
│  │  • newChat()                                           │ │
│  │  • deleteConversation(id: string)                      │ │
│  │  • loadConversations()                                 │ │
│  └────────────────────────────────────────────────────────┘ │
│                           ↓                                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │        API Layer (Axios Client)                        │ │
│  │                                                         │ │
│  │  chatAPI = {                                            │ │
│  │    sendMessage()                                        │ │
│  │    getConversations()                                   │ │
│  │    getConversation()                                    │ │
│  │    deleteConversation()                                 │ │
│  │    updateConversationTitle()                            │ │
│  │  }                                                       │ │
│  └────────────────────────────────────────────────────────┘ │
│                           ↓                                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │       Environment Configuration (.env)                 │ │
│  │  VITE_API_URL=http://localhost:5000                   │ │
│  └────────────────────────────────────────────────────────┘ │
│                           ↓                                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │          Backend API (Express/Node/etc)               │ │
│  │                                                         │ │
│  │  POST   /api/chat/send                                │ │
│  │  GET    /api/conversations                            │ │
│  │  GET    /api/conversations/:id                        │ │
│  │  DELETE /api/conversations/:id                        │ │
│  │  PATCH  /api/conversations/:id                        │ │
│  └────────────────────────────────────────────────────────┘ │
│                           ↓                                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │        AI Service (Gemini API / LLM)                   │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App
 └── ChatPage
      ├── Sidebar
      │    ├── Logo & New Chat Button
      │    ├── Conversation List
      │    │    └── Conversation Item (repeating)
      │    └── Settings/Info
      │
      └── ChatArea
           ├── MessageList
           │    ├── Empty State (initially)
           │    └── MessageItem (repeating for each message)
           │         ├── User Message (blue, right-aligned)
           │         └── AI Message (gray, left-aligned)
           │              ├── Avatar
           │              ├── Markdown Content
           │              └── Copy Button
           │
           ├── ChatInput
           │    ├── Textarea
           │    └── Send Button
           │
           └── Error Toast (when error exists)
```

## Data Flow

```
User Input (ChatInput)
    ↓
onSendMessage() called
    ↓
sendMessage(message) in useChat hook
    ↓
Optimistic update: Add user message to state
    ↓
API Call: POST /api/chat/send
    ↓
Backend processes & calls AI
    ↓
API Response: { conversationId, message }
    ↓
Update state with AI response
    ↓
Components re-render with new messages
    ↓
MessageList auto-scrolls to latest message
    ↓
UI displays conversation with both messages
```

## State Management Flow

```
┌─────────────────────────────────┐
│   Initial State (on mount)      │
│  ├─ No conversation selected    │
│  ├─ Empty conversations list    │
│  ├─ Loading: true               │
│  └─ Error: null                 │
└──────────────┬──────────────────┘
               ↓
        Load Conversations
               ↓
┌─────────────────────────────────┐
│   Ready State                   │
│  ├─ Conversations loaded        │
│  ├─ No conversation selected    │
│  ├─ Loading: false              │
│  └─ Error: null (if success)    │
└──────────────┬──────────────────┘
               ↓
         User Clicks Chat
               ↓
┌─────────────────────────────────┐
│  Active Conversation State      │
│  ├─ Conversation selected       │
│  ├─ Messages visible            │
│  ├─ Input enabled               │
│  └─ Ready to chat               │
└──────────────┬──────────────────┘
               ↓
         User Sends Message
               ↓
┌─────────────────────────────────┐
│  Sending State                  │
│  ├─ User message shown          │
│  ├─ Loading indicator visible   │
│  ├─ Input disabled              │
│  └─ Awaiting AI response        │
└──────────────┬──────────────────┘
               ↓
      Receive AI Response
               ↓
┌─────────────────────────────────┐
│  Complete State                 │
│  ├─ Both messages visible       │
│  ├─ Loading gone                │
│  ├─ Input enabled               │
│  └─ Ready for next message      │
└─────────────────────────────────┘
```

## Type System

```
TypeScript Types Hierarchy:

Message
  ├─ id: string
  ├─ content: string
  ├─ sender: 'user' | 'ai'
  ├─ timestamp: Date
  └─ loading?: boolean

Conversation
  ├─ id: string
  ├─ title: string
  ├─ messages: Message[]
  ├─ createdAt: Date
  └─ updatedAt: Date

ChatState
  ├─ currentConversationId: string | null
  ├─ conversations: Conversation[]
  ├─ loading: boolean
  └─ error: string | null

ChatResponse
  ├─ conversationId: string
  └─ message: { content: string, sender: 'ai' }
```

## Styling System

```
Tailwind CSS Structure:

Base Styles
├─ Dark theme colors
├─ Font stack
├─ Smooth scrolling
└─ Custom scrollbar

Component Utilities
├─ Flexbox layouts
├─ Spacing (gap, padding)
├─ Colors & backgrounds
├─ Rounded corners
├─ Shadows & borders
└─ Transitions

Responsive Design
├─ sm: 640px (mobile)
├─ md: 768px (tablet)
├─ lg: 1024px (desktop)
└─ xl: 1280px (large)

Dark Theme Palette
├─ dark-50 → dark-900
├─ Primary: blue-600
├─ Background: dark-900
├─ Surfaces: dark-800/dark-850
└─ Text: gray-100/gray-400
```

## Development Workflow

```
Local Development
├─ npm run dev (HMR enabled)
├─ Automatic reload on file changes
├─ React DevTools for debugging
└─ Network tab for API inspection
       ↓
Feature Development
├─ Create/update components
├─ Add types & interfaces
├─ Implement business logic
└─ Style with Tailwind
       ↓
Testing
├─ Manual testing in browser
├─ Check responsive design
├─ Test all user interactions
└─ Verify API integration
       ↓
Production Build
├─ npm run build
├─ Type checking (tsc)
├─ Vite optimization
└─ Minification & bundling
       ↓
Deployment
├─ Deploy dist/ folder
├─ Configure environment
├─ Set API endpoint
└─ Monitor in production
```

## Performance Considerations

```
Optimizations Implemented:
├─ Code splitting (components load separately)
├─ Tailwind CSS purging (unused styles removed)
├─ Message virtualization (ready for large lists)
├─ Memoization (prevent unnecessary re-renders)
└─ Lazy loading (components load on demand)

Bundle Analysis:
├─ React: ~40KB
├─ Dependencies: ~130KB
├─ CSS: ~4.4KB (gzipped)
└─ JavaScript: ~129KB (gzipped)

Load Time Targets:
├─ Initial: < 2s
├─ Interactive: < 3.5s
├─ Message: < 500ms
└─ API Response: < 2s (depends on backend)
```

## Security Considerations

```
Current Implementation:
├─ Type safety (TypeScript)
├─ Input sanitization (via markdown)
├─ XSS protection (React escaping)
└─ CORS configuration (via API)

Recommended Additions:
├─ HTTPS for API calls
├─ Authentication tokens
├─ Rate limiting
├─ Content security policy
├─ Input validation
└─ Error boundary component
```

---

This architecture ensures scalability, maintainability, and excellent user experience!
