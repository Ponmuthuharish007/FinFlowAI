// Authentication utilities and password hashing
import * as bcrypt from "https://deno.land/x/bcrypt@v0.4.1/mod.ts";
import * as kv from './kv_store.tsx';

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  fullName: string;
  companyId: string;
  role: 'admin' | 'accountant' | 'manager' | 'user';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
}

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

// Generate unique ID
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password);
}

// Verify password
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}

// Create new user (sign up)
export async function createUser(
  email: string,
  password: string,
  fullName: string,
  companyName?: string
): Promise<{ success: boolean; user?: User; companyId?: string; error?: string }> {
  try {
    // Check if user already exists
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return { success: false, error: 'Email already registered' };
    }

    // Generate IDs
    const userId = generateId();
    const companyId = companyName ? generateId() : 'demo-company-001';

    // Hash password
    const passwordHash = await hashPassword(password);

    // Create user object
    const user: User = {
      id: userId,
      email,
      passwordHash,
      fullName,
      companyId,
      role: companyName ? 'admin' : 'user', // First user of a company is admin
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Save user to database
    await kv.set(`user:${userId}`, user);
    await kv.set(`user_email:${email}`, userId); // Email index for quick lookup

    // If creating a new company, save it
    if (companyName) {
      const company = {
        id: companyId,
        companyName,
        currency: 'INR',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      await kv.set(`company:${companyId}`, company);
    }

    // Remove password hash before returning
    const { passwordHash: _, ...userWithoutPassword } = user;

    return { success: true, user: userWithoutPassword as User, companyId };
  } catch (error) {
    console.error('Error creating user:', error);
    return { success: false, error: 'Failed to create user: ' + String(error) };
  }
}

// Get user by email
export async function getUserByEmail(email: string): Promise<User | null> {
  try {
    const userId = await kv.get<string>(`user_email:${email}`);
    if (!userId) return null;

    const user = await kv.get<User>(`user:${userId}`);
    return user;
  } catch (error) {
    console.error('Error getting user by email:', error);
    return null;
  }
}

// Get user by ID
export async function getUserById(id: string): Promise<User | null> {
  try {
    return await kv.get<User>(`user:${id}`);
  } catch (error) {
    console.error('Error getting user by ID:', error);
    return null;
  }
}

// Authenticate user (login)
export async function authenticateUser(
  email: string,
  password: string
): Promise<{ success: boolean; session?: Session; error?: string }> {
  try {
    // Get user by email
    const user = await getUserByEmail(email);
    if (!user) {
      return { success: false, error: 'Invalid email or password' };
    }

    // Verify password
    const isValidPassword = await verifyPassword(password, user.passwordHash);
    if (!isValidPassword) {
      return { success: false, error: 'Invalid email or password' };
    }

    // Check if user is active
    if (!user.isActive) {
      return { success: false, error: 'Account is disabled' };
    }

    // Create session
    const sessionId = generateId();
    const session: Session = {
      id: sessionId,
      userId: user.id,
      email: user.email,
      fullName: user.fullName,
      companyId: user.companyId,
      role: user.role,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
    };

    // Save session
    await kv.set(`session:${sessionId}`, session);

    // Update last login
    user.lastLogin = new Date().toISOString();
    await kv.set(`user:${user.id}`, user);

    return { success: true, session };
  } catch (error) {
    console.error('Error authenticating user:', error);
    return { success: false, error: 'Authentication failed: ' + String(error) };
  }
}

// Verify session
export async function verifySession(sessionId: string): Promise<{ success: boolean; session?: Session; error?: string }> {
  try {
    const session = await kv.get<Session>(`session:${sessionId}`);
    if (!session) {
      return { success: false, error: 'Invalid session' };
    }

    // Check if session is expired
    if (new Date(session.expiresAt) < new Date()) {
      await kv.del(`session:${sessionId}`);
      return { success: false, error: 'Session expired' };
    }

    return { success: true, session };
  } catch (error) {
    console.error('Error verifying session:', error);
    return { success: false, error: 'Session verification failed' };
  }
}

// Logout (delete session)
export async function logout(sessionId: string): Promise<{ success: boolean; error?: string }> {
  try {
    await kv.del(`session:${sessionId}`);
    return { success: true };
  } catch (error) {
    console.error('Error logging out:', error);
    return { success: false, error: 'Logout failed' };
  }
}

// Update user
export async function updateUser(
  userId: string,
  updates: Partial<Omit<User, 'id' | 'email' | 'passwordHash' | 'createdAt'>>
): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    const user = await getUserById(userId);
    if (!user) {
      return { success: false, error: 'User not found' };
    }

    const updatedUser: User = {
      ...user,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`user:${userId}`, updatedUser);

    const { passwordHash: _, ...userWithoutPassword } = updatedUser;
    return { success: true, user: userWithoutPassword as User };
  } catch (error) {
    console.error('Error updating user:', error);
    return { success: false, error: 'Failed to update user' };
  }
}

// Change password
export async function changePassword(
  userId: string,
  oldPassword: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const user = await getUserById(userId);
    if (!user) {
      return { success: false, error: 'User not found' };
    }

    // Verify old password
    const isValidPassword = await verifyPassword(oldPassword, user.passwordHash);
    if (!isValidPassword) {
      return { success: false, error: 'Invalid current password' };
    }

    // Hash new password
    const newPasswordHash = await hashPassword(newPassword);

    // Update user
    user.passwordHash = newPasswordHash;
    user.updatedAt = new Date().toISOString();
    await kv.set(`user:${user.id}`, user);

    return { success: true };
  } catch (error) {
    console.error('Error changing password:', error);
    return { success: false, error: 'Failed to change password' };
  }
}
