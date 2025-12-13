"use client";

import { SessionProvider } from "next-auth/react";
import { AuthContextProvider } from "@/contexts/AuthContext";

export function AuthProvider({ children }) {
  return (
    <SessionProvider>
      <AuthContextProvider>
        {children}
      </AuthContextProvider>
    </SessionProvider>
  );
}
