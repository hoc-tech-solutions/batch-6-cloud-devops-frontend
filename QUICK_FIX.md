# Quick Fix - Step by Step Instructions

## ⚡ 2-Terminal Setup (Fastest Way)

### Terminal 1: Backend (Keep Running)

```bash
# Navigate to backend
cd "D:\HOC Intership\Batch 6 - cloud devops\backend"

# Install dependencies (if not done)
npm install

# Start backend server
npm run dev
```

**Wait for message:**
```
Server running on http://localhost:5000
```

✅ Keep this terminal open and running!

---

### Terminal 2: Frontend

```bash
# Navigate to frontend
cd "D:\HOC Intership\Batch 6 - cloud devops\frontend"

# Install dependencies (if not done)
npm install

# Start frontend
npm run dev
```

**You'll see:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173
  ➜  Press q to quit
```

---

## 🌐 Open in Browser

**Copy and paste this URL in your browser:**
```
http://localhost:5173
```

---

## 🧪 Test It

1. **Type a message:** "What is Gemini AI?"
2. **Press Enter** or click Send button
3. **Wait 2-3 seconds** for response

Expected:
- ✅ Message appears in chat
- ✅ AI response appears
- ✅ No red "Network Error" badge
- ✅ Conversation saved in sidebar

---

## ✅ Verification Checklist

Before opening browser, verify:

- [ ] Terminal 1 (Backend) shows "Server running on http://localhost:5000"
- [ ] Terminal 2 (Frontend) shows "VITE v5" and local URL
- [ ] Both terminals show no error messages (red text)

---

## 🔴 If Still Showing Network Error

### Quick Test

Open a third terminal:

```bash
# Test if backend is responding
curl http://localhost:5000/health
```

You should see:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "..."
}
```

**If you get "Connection refused":**
- Backend is NOT running
- Go back to Terminal 1
- Make sure it shows "Server running..."

---

## 🎯 What's Fixed

✅ Frontend now calls correct API endpoints (`/api/chat/...`)
✅ Responses parsed correctly
✅ Messages display properly
✅ Conversation history works

---

## 📸 Expected Screen After Fix

```
┌─────────────────────────────────────────────────┐
│ ✅ No "Network Error" badge (top right)        │
├──────────────┬──────────────────────────────────┤
│ HISTORY      │ Gemini Chat                      │
│              │                                  │
│ What is      │ User: "What is Gemini AI?"      │
│ Gemini...    │ AI: "Gemini is Google's..."     │
│              │ User: "Tell me more"            │
│              │ AI: "Sure! Gemini uses..."      │
│              │                                  │
│              │ [Type message here...]          │
│              │ [Send button]                   │
└──────────────┴──────────────────────────────────┘
```

---

## 🆘 Still Not Working?

1. **Close everything** (both terminals)
2. **Kill any process on port 5000:**
   ```bash
   netstat -ano | findstr :5000
   ```
   Then:
   ```bash
   taskkill /PID <PID> /F
   ```
3. **Restart both terminals from beginning**

---

**You're ready! Follow the 3 steps above.** 🚀
