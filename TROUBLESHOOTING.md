# Troubleshooting "Failed to fetch" Error

## Issue
When trying to login with admin credentials, you get a "Failed to fetch" error.

## Solution Steps

### 1. Make sure the backend server is running

Open a new terminal/PowerShell window and navigate to the server directory:

```powershell
cd server
npm run dev
```

You should see:
```
Server running on http://localhost:3001
Health check: http://localhost:3001/api/health
```

### 2. Verify the server is accessible

Open your browser and go to:
```
http://localhost:3001/api/health
```

You should see:
```json
{"status":"ok","message":"Server is running"}
```

### 3. Check CORS configuration

The server has CORS enabled, but if you're still having issues, make sure:
- The frontend is running on `http://localhost:5173` (default Vite port)
- The backend is running on `http://localhost:3001`

### 4. Verify API URL in frontend

Check that `src/services/api.js` has:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
```

### 5. Test the login endpoint directly

You can test the login API directly using curl or Postman:

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@shophub.com","password":"admin123"}'
```

### 6. Check browser console

Open browser DevTools (F12) and check:
- Console tab for any errors
- Network tab to see if the request is being made and what the response is

### 7. Common Issues

- **Port already in use**: If port 3001 is already in use, change it in `server/server.js`
- **Firewall blocking**: Windows Firewall might be blocking the connection
- **Server crashed**: Check the server terminal for error messages

## Default Admin Credentials

- Email: `admin@shophub.com`
- Password: `admin123`

