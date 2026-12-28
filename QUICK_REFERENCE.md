# Quick Reference Card

## 🚀 Essential Commands

```bash
# Start development server
npm run dev              # Runs on http://localhost:5173

# Build for production
npm run build           # Creates optimized dist/ folder

# Preview production build
npm run preview         # Test production build locally

# Run linter
npm run lint            # Check code quality

# Type checking
npx tsc --noEmit       # Verify TypeScript
```

## 📂 Key Files

| File | Purpose |
|------|---------|
| `src/App.tsx` | Root application component |
| `src/pages/ChatPage.tsx` | Main chat page |
| `src/components/*.tsx` | UI components |
| `src/hooks/useChat.ts` | State management |
| `src/types/index.ts` | TypeScript definitions |
| `src/utils/api.ts` | API client |
| `tailwind.config.js` | Theme configuration |
| `.env` | Environment variables |

## 🎨 Tailwind Color Palette

```
Primary: blue-600 (Accent color)
Dark Theme: dark-50 to dark-900
  dark-900: #111827 (Background)
  dark-850: #18212e (Sidebar)
  dark-800: #1f2937 (Surfaces)
  dark-700: #374151 (Borders)
  dark-500: #6b7280 (Text muted)
  dark-400: #9ca3af (Text secondary)
Text: gray-100 (Primary text)
```

## 📱 Responsive Breakpoints

```
sm:  ≥ 640px   (mobile landscape)
md:  ≥ 768px   (tablet)
lg:  ≥ 1024px  (desktop)
xl:  ≥ 1280px  (large screens)
```

## 🔌 API Endpoints

```
POST   /api/chat/send              Send message
GET    /api/conversations          Get all conversations
GET    /api/conversations/:id      Get conversation
DELETE /api/conversations/:id      Delete conversation
PATCH  /api/conversations/:id      Update conversation
```

## 💾 Environment Setup

```bash
# .env file
VITE_API_URL=http://localhost:5000
```

## 📊 Component Overview

| Component | File | Responsibility |
|-----------|------|-----------------|
| **ChatPage** | pages/ChatPage.tsx | Main container |
| **Sidebar** | components/Sidebar.tsx | Chat history |
| **ChatArea** | components/ChatArea.tsx | Chat wrapper |
| **MessageList** | components/MessageList.tsx | Messages display |
| **MessageItem** | components/MessageItem.tsx | Single message |
| **ChatInput** | components/ChatInput.tsx | Input field |

## 🎯 Common Tasks

### Add a New Component
1. Create file in `src/components/YourComponent.tsx`
2. Define props interface
3. Export component
4. Import in parent component

### Add a New API Endpoint
1. Add method in `src/utils/api.ts`
2. Update `useChat` hook if needed
3. Call from component via hook

### Change Theme Colors
1. Edit `tailwind.config.js`
2. Update `colors.dark` object
3. Rebuild to see changes

### Add a New Hook
1. Create file in `src/hooks/useYourHook.ts`
2. Define return interface
3. Export hook
4. Use in components

## 🐛 Debugging Tips

```bash
# Check TypeScript errors
npx tsc --noEmit

# View bundle analysis
npm run build -- --debug

# Test production build
npm run build && npm run preview

# Clear build cache
rm -rf dist .vite
npm run dev
```

## 📦 Project Size

- **CSS**: 4.44 kB (gzipped)
- **JS**: 129.96 kB (gzipped)
- **Total**: ~134 kB (gzipped)
- **Build Time**: ~6 seconds

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (latest)

## 📝 Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Send message |
| `Shift + Enter` | New line in input |
| `Ctrl/Cmd + K` | Search (ready for implementation) |

## 🔐 Security Checklist

- [ ] API uses HTTPS in production
- [ ] User input is validated
- [ ] Authentication is implemented
- [ ] Error messages don't leak info
- [ ] Dependencies are up to date
- [ ] CORS is properly configured
- [ ] Sensitive data is not logged

## 📚 Documentation Files

- **README.md** - Full documentation
- **QUICKSTART.md** - Quick start guide
- **DEVELOPMENT.md** - Development guide
- **ARCHITECTURE.md** - System architecture
- **PROJECT_SUMMARY.md** - Completion summary

## 🎓 Useful Links

- React Docs: https://react.dev
- TypeScript: https://www.typescriptlang.org
- Tailwind: https://tailwindcss.com
- Vite: https://vitejs.dev
- Axios: https://axios-http.com

## 💡 Pro Tips

1. Use React DevTools for debugging
2. Check Network tab for API calls
3. Use Tailwind's hover/focus states
4. Keep components under 300 lines
5. Test on mobile frequently
6. Use type-safe imports
7. Keep state at appropriate level
8. Document complex logic

## 🚨 Common Issues

| Issue | Solution |
|-------|----------|
| Styles not appearing | Restart dev server, check content in tailwind.config.js |
| Types not found | Check import paths, verify file exists |
| API calls fail | Check VITE_API_URL, ensure backend is running |
| Hot reload not working | Restart npm run dev |
| Port already in use | Kill process or use --port flag |

## 📋 Pre-deployment Checklist

- [ ] All TypeScript errors resolved
- [ ] Production build successful
- [ ] Environment variables configured
- [ ] API endpoints tested
- [ ] Responsive design verified
- [ ] Browser compatibility checked
- [ ] Performance acceptable
- [ ] Error handling implemented
- [ ] Security requirements met
- [ ] Documentation updated

---

**Version**: 1.0.0  
**Last Updated**: 2026-12-09  
**Status**: Production Ready ✅
