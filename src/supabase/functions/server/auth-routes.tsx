// Authentication route handlers
import type { Context } from "npm:hono";
import * as auth from './auth.tsx';

// Sign up route
export async function signupRoute(c: Context) {
  try {
    const body = await c.req.json();
    const { email, password, fullName, companyName } = body;

    // Validation
    if (!email || !password || !fullName) {
      return c.json({ 
        success: false, 
        error: 'Email, password, and full name are required' 
      }, 400);
    }

    if (password.length < 6) {
      return c.json({ 
        success: false, 
        error: 'Password must be at least 6 characters long' 
      }, 400);
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return c.json({ 
        success: false, 
        error: 'Invalid email format' 
      }, 400);
    }

    // Create user
    const result = await auth.createUser(email, password, fullName, companyName);

    if (!result.success) {
      return c.json({ success: false, error: result.error }, 400);
    }

    // Auto-login after signup
    const loginResult = await auth.authenticateUser(email, password);

    if (!loginResult.success) {
      return c.json({ 
        success: true, 
        message: 'Account created successfully. Please login.',
        user: result.user 
      });
    }

    return c.json({ 
      success: true, 
      message: 'Account created successfully',
      user: result.user,
      session: loginResult.session,
      companyId: result.companyId
    });

  } catch (error) {
    console.error('Signup error:', error);
    return c.json({ 
      success: false, 
      error: 'Signup failed: ' + String(error) 
    }, 500);
  }
}

// Login route
export async function loginRoute(c: Context) {
  try {
    const body = await c.req.json();
    const { email, password } = body;

    // Validation
    if (!email || !password) {
      return c.json({ 
        success: false, 
        error: 'Email and password are required' 
      }, 400);
    }

    // Authenticate user
    const result = await auth.authenticateUser(email, password);

    if (!result.success) {
      return c.json({ success: false, error: result.error }, 401);
    }

    return c.json({ 
      success: true, 
      message: 'Login successful',
      session: result.session
    });

  } catch (error) {
    console.error('Login error:', error);
    return c.json({ 
      success: false, 
      error: 'Login failed: ' + String(error) 
    }, 500);
  }
}

// Logout route
export async function logoutRoute(c: Context) {
  try {
    const sessionId = c.req.header('X-Session-ID');

    if (!sessionId) {
      return c.json({ 
        success: false, 
        error: 'Session ID required' 
      }, 400);
    }

    const result = await auth.logout(sessionId);

    return c.json({ 
      success: result.success, 
      message: result.success ? 'Logout successful' : result.error 
    });

  } catch (error) {
    console.error('Logout error:', error);
    return c.json({ 
      success: false, 
      error: 'Logout failed: ' + String(error) 
    }, 500);
  }
}

// Verify session route
export async function verifyRoute(c: Context) {
  try {
    const sessionId = c.req.header('X-Session-ID');

    if (!sessionId) {
      return c.json({ 
        success: false, 
        error: 'Session ID required' 
      }, 400);
    }

    const result = await auth.verifySession(sessionId);

    if (!result.success) {
      return c.json({ success: false, error: result.error }, 401);
    }

    return c.json({ 
      success: true, 
      session: result.session 
    });

  } catch (error) {
    console.error('Verify session error:', error);
    return c.json({ 
      success: false, 
      error: 'Session verification failed: ' + String(error) 
    }, 500);
  }
}

// Change password route
export async function changePasswordRoute(c: Context) {
  try {
    const sessionId = c.req.header('X-Session-ID');

    if (!sessionId) {
      return c.json({ 
        success: false, 
        error: 'Session ID required' 
      }, 400);
    }

    // Verify session
    const sessionResult = await auth.verifySession(sessionId);
    if (!sessionResult.success || !sessionResult.session) {
      return c.json({ success: false, error: 'Invalid session' }, 401);
    }

    const body = await c.req.json();
    const { oldPassword, newPassword } = body;

    // Validation
    if (!oldPassword || !newPassword) {
      return c.json({ 
        success: false, 
        error: 'Old password and new password are required' 
      }, 400);
    }

    if (newPassword.length < 6) {
      return c.json({ 
        success: false, 
        error: 'New password must be at least 6 characters long' 
      }, 400);
    }

    // Change password
    const result = await auth.changePassword(
      sessionResult.session.userId,
      oldPassword,
      newPassword
    );

    if (!result.success) {
      return c.json({ success: false, error: result.error }, 400);
    }

    return c.json({ 
      success: true, 
      message: 'Password changed successfully' 
    });

  } catch (error) {
    console.error('Change password error:', error);
    return c.json({ 
      success: false, 
      error: 'Password change failed: ' + String(error) 
    }, 500);
  }
}
