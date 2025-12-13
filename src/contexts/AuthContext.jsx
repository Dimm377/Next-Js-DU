"use client";

import { createContext, useContext, useState, useEffect } from 'react';
import { useSession, signOut as nextAuthSignOut } from 'next-auth/react';

const AuthContext = createContext(null);

export function AuthContextProvider({ children }) {
  const { data: session, status: nextAuthStatus } = useSession();
  const [jwtUser, setJwtUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch user from custom JWT auth
  useEffect(() => {
    const fetchJwtUser = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setJwtUser(data);
        } else {
          setJwtUser(null);
        }
      } catch (err) {
        setJwtUser(null);
      } finally {
        setLoading(false);
      }
    };

    // Only fetch JWT user if NextAuth session is not loading
    if (nextAuthStatus !== 'loading') {
      fetchJwtUser();
    }
  }, [nextAuthStatus]);

  // Prioritize NextAuth session, fallback to JWT user
  const user = session?.user || jwtUser;
  const isAuthenticated = !!user;
  const isLoading = nextAuthStatus === 'loading' || loading;

  // Unified sign out handler
  const signOut = async () => {
    // Clear JWT cookie
    await fetch('/api/auth/logout', { method: 'POST' });
    // Also sign out from NextAuth if there was a session
    if (session) {
      await nextAuthSignOut({ callbackUrl: '/login' });
    } else {
      window.location.href = '/login';
    }
  };

  // Refetch user data (useful after login)
  const refetchUser = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        setJwtUser(data);
      }
    } catch (err) {
      console.error('Failed to refetch user:', err);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isLoading, 
      signOut,
      refetchUser,
      // Keep original session for backward compatibility
      session
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthContextProvider');
  }
  return context;
}
