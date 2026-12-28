# Frontend Network Error - Fix Guide

## 🔴 Problems Found & Fixed

### 1. **API Endpoint Mismatch** ✅ FIXED
- **Problem**: Frontend was calling `/api/conversations/` but backend has `/api/chat/conversations/`
- **Fixed**: Updated all endpoints to use correct `/api/chat/` prefix
- **Files Changed**: `src/utils/api.ts`

### 2. **Response Parsing Error** ✅ FIXED
- **Problem**: Frontend expected different response structure
- **Fixed**: Updated `useChat.ts` to correctly parse backend responses
- **Files Changed**: `src/hooks/useChat.ts`

### 3. **Missing userId Parameter** ✅ FIXED
- **Problem**: Frontend didn't send userId to backend
- **Fixed**: Added userId parameter to all API calls
- **Files Changed**: `src/utils/api.ts`

### 4. **Backend Server Not Running** ⚠️ ACTION NEEDED
- **Problem**: The error badge shows backend connection failed
- **Solution**: Start the backend server (see steps below)

---

## ✅ Fix Checklist - Follow These Steps

### Step 1: Ensure Backend is Running

Open a new terminal and navigate to the backend directory:

```bash
cd "D:\HOC Intership\Batch 6 - cloud devops\backend"
npm run dev
```

Expected output:
```
Server running on http://localhost:5000
```

✅ Wait for this message before proceeding.

### Step 2: Verify Backend is Accessible

In a new terminal, test the backend:

```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-10T12:00:00Z"
}
```

✅ If you see this, backend is working!

### Step 3: Restart Frontend Development Server

Go back to the frontend terminal and restart:

```bash
# If running, press Ctrl+C to stop
npm run dev
```

Expected output:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173
```

✅ Open http://localhost:5173 in your browser

### Step 4: Check Frontend Environment

Verify `.env` is configured:

```bash
cat .env
```

Should show:
```
VITE_API_URL=http://localhost:5000
```

---

## 🧪 Test the Application

1. **Open Browser**: http://localhost:5173
2. **Type a Message**: "Hello, what is AI?"
3. **Click Send** (or press Enter)

Expected behavior:
- Message appears in chat
- AI response appears below
- Conversation saved in sidebar

---

## 🐛 If Network Error Still Appears

### Check 1: Backend Running?
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Check
curl http://localhost:5000/health
```

### Check 2: Correct Port?
- Backend should run on: `http://localhost:5000`
- Frontend should run on: `http://localhost:5173`
- .env should have: `VITE_API_URL=http://localhost:5000`

### Check 3: Dependencies Installed?

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Check 4: Check Browser Console

1. Open Browser DevTools (F12)
2. Go to **Console** tab
3. Look for error messages
4. Share any red errors

### Check 5: Check Network Tab

1. Open Browser DevTools (F12)
2. Go to **Network** tab
3. Click Send in chat
4. Look for failed requests (red X)
5. Click on request to see details

---

## 📋 Correct API Endpoints

Frontend should call these endpoints on backend:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/chat/send` | Send message |
| GET | `/api/chat/conversations` | List conversations |
| GET | `/api/chat/conversations/:id` | Get conversation |
| POST | `/api/chat/conversations` | Create conversation |
| DELETE | `/api/chat/conversations/:id` | Delete conversation |

---

## 🔧 Configuration Verification

### Backend .env
```bash
cat "D:\HOC Intership\Batch 6 - cloud devops\backend\.env"
```

Should have:
```
MONGODB_URI=mongodb+srv://...
GEMINI_API_KEY=your_key
PORT=5000
CORS_ORIGIN=http://localhost:3000
```

### Frontend .env
```bash
cat "D:\HOC Intership\Batch 6 - cloud devops\frontend\.env"
```

Should have:
```
VITE_API_URL=http://localhost:5000
```

---

## 🚀 Expected Result After Fixes

✅ Application should show:
- Left sidebar with conversation history
- Main chat area
- Input field at bottom
- Messages sending and receiving
- NO "Network Error" badge

---

## 📞 Still Having Issues?

Share the following in browser console (F12 → Console):
1. Any red error messages
2. The URL you're accessing
3. What you see on screen

**Run these commands and share output:**

```bash
# Check backend
curl http://localhost:5000/health

# Check API call
curl -X POST http://localhost:5000/api/chat/conversations \
  -H "Content-Type: application/json" \
  -d '{"initialMessage": "test", "userId": "test-user"}'
```

---

## 🎯 Summary of Changes Made

✅ Fixed `/api/conversations` → `/api/chat/conversations`
✅ Fixed response parsing in useChat hook
✅ Added userId to all API calls
✅ Improved error handling
✅ Better message rendering

**Files Modified:**
- `frontend/src/utils/api.ts`
- `frontend/src/hooks/useChat.ts`

Ready to test! 🚀
