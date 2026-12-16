# 🔧 Fix "Failed to send message" Error

## Problem
The contact form shows "Failed to send message. Please try again." error.

## Root Cause
The backend server is running with **outdated code** that doesn't have the contact routes configured. You need to **restart the backend server** to load the updated configuration.

## ✅ Solution

### Step 1: Stop the Current Backend Server
You need to stop the old backend server process:

1. **Find the terminal/window running the backend**
   - Look for a terminal window that shows "Server is running on http://localhost:5000"
   - OR look for a window that you started with `npm run dev` from the backend folder

2. **Stop the server**
   - Press `Ctrl + C` in that terminal window
   - If you can't find it, use Task Manager:
     - Press `Ctrl + Shift + Esc`
     - Find "Node.js" processes
     - End the one using port 5000

### Step 2: Restart the Backend Server
Open a **NEW** terminal in the project root and run:

```powershell
cd backend
npm run dev
```

**Expected Output:**
```
Server is running on http://localhost:5000
Environment: development
```

### Step 3: Verify Backend is Working
In another terminal, test the API:

```powershell
# Test the contact endpoint
$body = @{name='Test';email='test@example.com';subject='Test';message='Test'} | ConvertTo-Json
Invoke-RestMethod -Uri 'http://localhost:5000/api/contact' -Method POST -Body $body -ContentType 'application/json'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Message sent successfully! I will get back to you soon."
}
```

### Step 4: Test the Contact Form
1. Make sure frontend is running on http://localhost:3000
2. Navigate to the Contact section
3. Fill out the form
4. Click "Send Message"
5. You should see "Message sent successfully!"
6. Check your email at kibetdan202@gmail.com

---

## Alternative: Restart Everything Fresh

If the above doesn't work, restart both servers from scratch:

### Kill All Node Processes
```powershell
# Stop all Node.js processes
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
```

### Start Fresh
```powershell
# Option 1: Use the startup script
.\start-dev.ps1

# Option 2: Manual start
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend  
npm start
```

---

## 🔍 Troubleshooting

### Error: "Route POST /api/contact not found"
**Cause:** Backend server has old code
**Fix:** Restart backend server (see Step 1 & 2 above)

### Error: "EADDRINUSE: address already in use :::5000"
**Cause:** Port 5000 is already in use
**Fix:** 
```powershell
# Find and kill process on port 5000
$process = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue
if ($process) {
    Stop-Process -Id $process.OwningProcess -Force
}
# Then restart backend
cd backend
npm run dev
```

### Error: "Network Error" in browser console
**Cause:** Backend not running or CORS issue
**Fix:** 
1. Check backend terminal is running and shows "Server is running..."
2. Verify backend is on http://localhost:5000
3. Check frontend `.env` has `REACT_APP_API_URL=http://localhost:5000/api`

### Error: "Failed to send message" with no details
**Cause:** Multiple possible issues
**Fix:**
1. Open browser developer tools (F12)
2. Go to Console tab
3. Try submitting form again
4. Check error message in console
5. Check Network tab for failed requests

---

## ✅ Verification Checklist

After restarting, verify:

- [ ] Backend terminal shows: "Server is running on http://localhost:5000"
- [ ] Frontend is running on http://localhost:3000
- [ ] Test API command returns success
- [ ] Contact form submission works
- [ ] Email received at kibetdan202@gmail.com
- [ ] Browser console shows no errors

---

## 🎯 Quick Fix Command

Run this to stop everything and start fresh:

```powershell
# Stop all node processes
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# Wait a moment
Start-Sleep -Seconds 2

# Start backend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; npm run dev"

# Wait for backend to start
Start-Sleep -Seconds 3

# Start frontend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; npm start"

Write-Host "Servers restarted! Check the new terminal windows." -ForegroundColor Green
```

---

## 📧 Expected Behavior When Working

**Frontend:**
1. Fill contact form
2. Click "Send Message"
3. Button shows "Sending..."
4. Success message: "Message sent successfully!"
5. Form clears automatically

**Backend (Terminal):**
```
✅ Contact form submitted successfully:
  name: [Name]
  email: [Email]
  subject: [Subject]
  timestamp: [Time]
  saved_to_db: true
```

**Email:**
- You receive notification at kibetdan202@gmail.com
- Sender receives auto-reply

---

## 💡 Pro Tip

Always restart the backend server after making changes to:
- Route files (`backend/routes/*.js`)
- Server configuration (`backend/index.js`)
- Environment variables (`backend/.env`)

Node.js doesn't auto-reload these files unless you're using `nodemon` with proper watch settings.

---

## Need More Help?

If the error persists after restarting:
1. Check backend terminal for error messages
2. Check browser console (F12) for detailed errors
3. Run the verification script: `.\verify-setup.ps1`
4. Test email directly: `cd backend; node test-email.js`

The backend code is correct - you just need to restart it! 🚀
