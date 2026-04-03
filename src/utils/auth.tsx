// Frontend Authentication Utilities
import { projectId, publicAnonKey } from './supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-e7e0ee1c`;

export interface Session {
  id: string;
  userId: string;
  email: string;
  fullName: string;
  companyId: string;
  role: string;
  createdAt: string;
  expiresAt: string;
}

export interface AuthResponse {
  success: boolean;
  session?: Session;
  user?: any;
  companyId?: string;
  message?: string;
  error?: string;
}

// Storage keys
const SESSION_KEY = 'finance_ai_session';
const SESSION_ID_KEY = 'finance_ai_session_id';

// API request helper
async function authRequest(
  endpoint: string,
  options: RequestInit = {}
): Promise<AuthResponse> {
  try {
    const sessionId = getSessionId();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`,
      ...options.headers,
    };

    if (sessionId) {
      headers['X-Session-ID'] = sessionId;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const result = await response.json();

    if (!response.ok) {
      console.error(`Auth API Error at ${endpoint}:`, result);
      return { success: false, error: result.error || 'Request failed' };
    }

    return result;
  } catch (error) {
    console.error(`Auth Network Error at ${endpoint}:`, error);
    return { success: false, error: String(error) };
  }
}

// Get session from localStorage
export function getSession(): Session | null {
  try {
    const sessionData = localStorage.getItem(SESSION_KEY);
    if (!sessionData) return null;

    const session: Session = JSON.parse(sessionData);

    // Check if session is expired
    if (new Date(session.expiresAt) < new Date()) {
      clearSession();
      return null;
    }

    return session;
  } catch (error) {
    console.error('Error getting session:', error);
    return null;
  }
}

// Get session ID
export function getSessionId(): string | null {
  return localStorage.getItem(SESSION_ID_KEY);
}

// Save session to localStorage
export function saveSession(session: Session): void {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    localStorage.setItem(SESSION_ID_KEY, session.id);
  } catch (error) {
    console.error('Error saving session:', error);
  }
}

// Clear session from localStorage
export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(SESSION_ID_KEY);
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
  const session = getSession();
  return session !== null;
}

// Sign up new user
export async function signup(
  email: string,
  password: string,
  fullName: string,
  companyName?: string
): Promise<AuthResponse> {
  const result = await authRequest('/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ email, password, fullName, companyName }),
  });

  if (result.success && result.session) {
    saveSession(result.session);
  }

  return result;
}

// Login user
export async function login(email: string, password: string): Promise<AuthResponse> {
  const result = await authRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  if (result.success && result.session) {
    saveSession(result.session);
  }

  return result;
}

// Logout user
export async function logout(): Promise<AuthResponse> {
  const result = await authRequest('/auth/logout', {
    method: 'POST',
  });

  clearSession();
  return result;
}

// Verify current session
export async function verifySession(): Promise<AuthResponse> {
  const localSession = getSession();
  if (!localSession) {
    return { success: false, error: 'No active session' };
  }

  const result = await authRequest('/auth/verify', {
    method: 'GET',
  });

  if (!result.success) {
    clearSession();
  }

  return result;
}

// Change password
export async function changePassword(
  oldPassword: string,
  newPassword: string
): Promise<AuthResponse> {
  return await authRequest('/auth/change-password', {
    method: 'POST',
    body: JSON.stringify({ oldPassword, newPassword }),
  });
}

// Get current user info
export function getCurrentUser(): {
  userId: string;
  email: string;
  fullName: string;
  companyId: string;
  role: string;
} | null {
  const session = getSession();
  if (!session) return null;

  return {
    userId: session.userId,
    email: session.email,
    fullName: session.fullName,
    companyId: session.companyId,
    role: session.role,
  };
}

// Update DEFAULT_COMPANY_ID in api.tsx based on current user
export function getCurrentCompanyId(): string {
  const user = getCurrentUser();
  return user?.companyId || 'demo-company-001';
}
