import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'tea-jwt-secret-key-2026';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export async function getAuthUser(): Promise<AuthUser | null> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('tea_session');
    
    if (!sessionCookie || !sessionCookie.value) {
      return null;
    }
    
    const decoded = jwt.verify(sessionCookie.value, JWT_SECRET) as AuthUser;
    return decoded;
  } catch (error) {
    console.error('Auth check failed:', error);
    return null;
  }
}