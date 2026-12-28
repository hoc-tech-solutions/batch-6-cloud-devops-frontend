# Development Guide

This guide provides detailed information for developers working on the Gemini Chat Application UI.

## Table of Contents

1. [Architecture](#architecture)
2. [File Organization](#file-organization)
3. [Component Development](#component-development)
4. [State Management](#state-management)
5. [API Integration](#api-integration)
6. [Styling Guide](#styling-guide)
7. [Testing](#testing)
8. [Deployment](#deployment)

## Architecture

The application follows a component-based architecture with clear separation of concerns:

```
┌─────────────────────────────────────┐
│          React App (ChatPage)        │
├─────────────────────────────────────┤
│  Sidebar  │        ChatArea          │
│           ├──────────────────────────┤
│           │      MessageList         │
│           │      (messages display)  │
│           ├──────────────────────────┤
│           │      ChatInput           │
│           │  (message input area)    │
└─────────────────────────────────────┘
         ↓
    useChat Hook
    (State Management)
         ↓
    API Layer (Axios)
         ↓
    Backend API
```

## File Organization

### `/src/components`
React components for UI rendering. Each component should be:
- **Focused**: Single responsibility
- **Reusable**: Accept props for customization
- **Stateless when possible**: Use props over local state

**Example Component Structure**:
```typescript
import { ReactNode } from 'react';

interface ComponentProps {
  title: string;
  children?: ReactNode;
  onClick?: () => void;
}

export const Component = ({ title, children, onClick }: ComponentProps) => {
  return (
    <div onClick={onClick}>
      <h1>{title}</h1>
      {children}
    </div>
  );
};
```

### `/src/hooks`
Custom React hooks for state management and side effects.

**Guidelines**:
- Encapsulate business logic
- Return organized objects with clear method names
- Handle loading and error states
- Manage cleanup properly

### `/src/types`
TypeScript type definitions and interfaces.

**Organization**:
```typescript
// Domain models
export interface Message { ... }
export interface Conversation { ... }

// API response types
export interface ChatResponse { ... }

// Application state
export interface ChatState { ... }
```

### `/src/utils`
Utility functions and configuration.

**Common utilities**:
- API client setup
- Helper functions
- Constants
- Formatting functions

### `/src/styles`
Global and component-level CSS styles using Tailwind CSS.

## Component Development

### Creating a New Component

1. **Define TypeScript Props Interface**
```typescript
interface MyComponentProps {
  title: string;
  isActive?: boolean;
  onAction?: (data: any) => void;
}
```

2. **Create Functional Component**
```typescript
export const MyComponent = ({ title, isActive, onAction }: MyComponentProps) => {
  return (
    <div className={isActive ? 'bg-blue-600' : 'bg-gray-700'}>
      {title}
    </div>
  );
};
```

3. **Add to Appropriate Directory**
- UI components → `src/components/`
- Pages → `src/pages/`

### Component Best Practices

✅ **DO**:
- Use TypeScript for all props
- Keep components small (<300 lines)
- Use descriptive names
- Memoize expensive computations
- Handle edge cases (empty states, errors)

❌ **DON'T**:
- Prop drilling (use context if needed)
- Inline complex logic
- Hardcoded strings (use constants)
- Unnecessary re-renders

## State Management

### Using the useChat Hook

The `useChat` hook provides centralized state management:

```typescript
const {
  currentConversation,     // Current conversation object
  currentConversationId,   // Current conversation ID
  conversations,           // All conversations
  loading,                 // Loading state
  error,                   // Error message
  sendMessage,             // Send message function
  newChat,                 // Start new conversation
  deleteConversation,      // Delete conversation
  loadConversation,        // Load specific conversation
  loadConversations,       // Fetch all conversations
} = useChat();
```

### State Update Pattern

```typescript
// Hook manages state updates internally
const handleSendMessage = async (content: string) => {
  await sendMessage(content);
  // State updates automatically
};
```

## API Integration

### Adding a New API Endpoint

1. **Define in `src/utils/api.ts`**:
```typescript
export const chatAPI = {
  newMethod: (params: any) =>
    api.post('/api/endpoint', params),
};
```

2. **Update Hook** (`src/hooks/useChat.ts`):
```typescript
const myMethod = useCallback(async (param: string) => {
  try {
    const response = await chatAPI.newMethod(param);
    // Handle response and update state
  } catch (error) {
    // Handle error
  }
}, [state]);
```

3. **Use in Component**:
```typescript
const { myMethod } = useChat();

const handleAction = () => {
  myMethod('param');
};
```

### Error Handling

```typescript
try {
  const response = await api.get('/endpoint');
} catch (error) {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message || 'An error occurred';
    setState(prev => ({ ...prev, error: message }));
  }
}
```

## Styling Guide

### Tailwind CSS Classes

The project uses Tailwind CSS v4. All styling should use utility classes:

```typescript
<div className="flex gap-4 p-4 bg-dark-800 rounded-lg hover:bg-dark-700 transition-colors">
  Content
</div>
```

### Responsive Design

Use breakpoint prefixes for responsive layouts:
```typescript
<div className="w-full md:w-64 lg:w-80 px-4 md:px-6">
  Content
</div>
```

**Breakpoints**:
- `sm`: 640px (mobile landscape)
- `md`: 768px (tablet)
- `lg`: 1024px (desktop)
- `xl`: 1280px (large screens)

### Custom Theme

Custom colors defined in `tailwind.config.js`:
```javascript
colors: {
  dark: {
    50: "#f9fafb",
    // ... through 900
  }
}
```

## Testing

### Unit Testing

Future: Add Jest/Vitest for component testing.

**Example Test Structure**:
```typescript
import { render, screen } from '@testing-library/react';
import { Component } from './Component';

describe('Component', () => {
  it('renders with props', () => {
    render(<Component title="Test" />);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });
});
```

### Manual Testing Checklist

- [ ] Component renders without errors
- [ ] Props are handled correctly
- [ ] User interactions work as expected
- [ ] Responsive design works on all breakpoints
- [ ] Error states are displayed properly
- [ ] Loading states show correctly
- [ ] No console errors or warnings

## Deployment

### Production Build

```bash
npm run build
```

Output: `dist/` directory ready for deployment

### Deployment Options

#### Vercel
```bash
npm i -g vercel
vercel
```

#### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

#### Docker
```dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm i -g serve
COPY --from=builder /app/dist ./dist
CMD ["serve", "-s", "dist", "-l", "5173"]
```

### Environment Configuration for Deployment

Update `.env` for production:
```bash
VITE_API_URL=https://api.production.com
```

## Performance Tips

### Component Optimization

```typescript
// Use memo for expensive components
export const ExpensiveComponent = memo(({ data }: Props) => {
  return <div>{data}</div>;
}, (prevProps, nextProps) => {
  return prevProps.data === nextProps.data;
});
```

### Code Splitting

```typescript
// Lazy load components
const ChatPage = lazy(() => import('./pages/ChatPage'));

<Suspense fallback={<Loading />}>
  <ChatPage />
</Suspense>
```

### Bundle Analysis

```bash
npm install -g vite-plugin-visualizer
# Configure in vite.config.ts
```

## Debugging

### React DevTools
- Install React DevTools browser extension
- Inspect component hierarchy
- Monitor state updates

### Network Inspection
- Use browser DevTools Network tab
- Check API requests/responses
- Verify error handling

### Console Logging
```typescript
// Use for debugging
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info', data);
}
```

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/feature-name

# Commit changes
git commit -m "feat: add new feature"

# Push to remote
git push origin feature/feature-name

# Create Pull Request
# Review and merge
```

## Resources

- **React**: https://react.dev
- **TypeScript**: https://www.typescriptlang.org/docs/
- **Tailwind**: https://tailwindcss.com/docs
- **Vite**: https://vitejs.dev/guide/
- **Axios**: https://axios-http.com/docs/intro

## Common Issues & Solutions

### HMR Not Working
```bash
# Restart dev server
npm run dev
```

### TypeScript Errors
```bash
# Check type errors
npx tsc --noEmit

# Fix automatically
npx tsc --noEmit --noImplicitAny
```

### Tailwind Styles Not Applying
- Check class name syntax
- Verify in `tailwind.config.js` content patterns
- Restart dev server

---

**Happy Coding! 🚀**
