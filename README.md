# Express Session Management with Cookies

A simple demonstration of session management using Express.js and cookie-parser.

## Features

✅ **Secure Session Management** - HTTP-only cookies for security  
✅ **Auto-Expiration** - Sessions expire after 5 minutes  
✅ **Session Extension** - Activity extends session lifetime  
✅ **Real-time Countdown** - Visual timer showing remaining session time  
✅ **Auto-Redirect** - Redirects to login when session expires  
✅ **Clean Logout** - Proper session cleanup on logout  

## Installation

```bash
npm install
```

## Usage

1. Start the server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Login with any username and password

4. You'll see the welcome page with session information

5. Session will expire after 5 minutes, or click logout to end session

## How It Works

### Session Creation
- When a user logs in, a unique session ID is generated
- Session data is stored server-side in a Map
- Session ID is sent to client as HTTP-only cookie
- Session expiration time is set to 5 minutes

### Session Validation
- Every protected route checks for valid session cookie
- Server validates session ID and expiration time
- Expired sessions are automatically cleaned up
- Active sessions are extended on each request

### Session Expiration
- Sessions expire after 5 minutes of inactivity
- Client shows real-time countdown timer
- Auto-redirect to login page when expired
- Warning indicator when < 1 minute remains

## Project Structure

```
Session Management with Cookies/
├── server.js              # Express server with session logic
├── package.json           # Project dependencies
├── public/
│   ├── login.html        # Login page
│   └── welcome.html      # Protected welcome page
└── README.md             # This file
```

## API Endpoints

- `GET /` - Redirects to welcome page
- `GET /login` - Login page
- `POST /login` - Process login and create session
- `GET /welcome` - Protected welcome page (requires session)
- `GET /api/session-info` - Get current session information
- `POST /logout` - Logout and destroy session

## Configuration

Modify session duration in `server.js`:
```javascript
const SESSION_DURATION = 5 * 60 * 1000; // 5 minutes
```

## Technologies Used

- **Express.js** - Web framework
- **cookie-parser** - Cookie parsing middleware
- **Native JavaScript** - Client-side interactivity
- **HTML5 & CSS3** - Modern UI

## Security Features

- HTTP-only cookies prevent XSS attacks
- Session IDs are randomly generated
- Server-side session validation
- Automatic session cleanup
- No sensitive data in cookies
