const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Session configuration
const SESSION_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds
const sessions = new Map(); // Store active sessions

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// Session validation middleware
function checkSession(req, res, next) {
    const sessionId = req.cookies.sessionId;
    
    if (!sessionId || !sessions.has(sessionId)) {
        return res.redirect('/login');
    }
    
    const session = sessions.get(sessionId);
    
    // Check if session expired
    if (Date.now() > session.expiresAt) {
        sessions.delete(sessionId);
        res.clearCookie('sessionId');
        return res.redirect('/login?expired=true');
    }
    
    // Extend session on activity
    session.expiresAt = Date.now() + SESSION_DURATION;
    req.session = session;
    next();
}

// Generate unique session ID
function generateSessionId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Routes
app.get('/', (req, res) => {
    res.redirect('/welcome');
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    // Simple authentication (in production, use proper authentication)
    if (username && password) {
        // Create session
        const sessionId = generateSessionId();
        const session = {
            username,
            createdAt: Date.now(),
            expiresAt: Date.now() + SESSION_DURATION
        };
        
        sessions.set(sessionId, session);
        
        // Set cookie
        res.cookie('sessionId', sessionId, {
            httpOnly: true,
            maxAge: SESSION_DURATION
        });
        
        console.log(`[${new Date().toISOString()}] User '${username}' logged in. Session ID: ${sessionId}`);
        
        res.redirect('/welcome');
    } else {
        res.redirect('/login?error=true');
    }
});

app.get('/welcome', checkSession, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'welcome.html'));
});

app.get('/api/session-info', checkSession, (req, res) => {
    const timeRemaining = Math.floor((req.session.expiresAt - Date.now()) / 1000);
    res.json({
        username: req.session.username,
        timeRemaining,
        expiresAt: new Date(req.session.expiresAt).toISOString()
    });
});

app.post('/logout', (req, res) => {
    const sessionId = req.cookies.sessionId;
    
    if (sessionId && sessions.has(sessionId)) {
        const username = sessions.get(sessionId).username;
        sessions.delete(sessionId);
        console.log(`[${new Date().toISOString()}] User '${username}' logged out. Session ID: ${sessionId}`);
    }
    
    res.clearCookie('sessionId');
    res.redirect('/login');
});

// Clean up expired sessions periodically
setInterval(() => {
    const now = Date.now();
    for (const [sessionId, session] of sessions.entries()) {
        if (now > session.expiresAt) {
            console.log(`[${new Date().toISOString()}] Session expired for user '${session.username}'. Session ID: ${sessionId}`);
            sessions.delete(sessionId);
        }
    }
}, 60000); // Check every minute

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Session duration: ${SESSION_DURATION / 1000} seconds`);
});
