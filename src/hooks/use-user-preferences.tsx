"use client";

import type { UserPreferences } from "@/lib/types";
import React, { createContext, useContext, useState, ReactNode, useMemo } from "react";

interface UserPreferencesContextType {
  preferences: UserPreferences | null;
  setPreferences: (preferences: UserPreferences | null) => void;
  isOnboarded: boolean;
}

const UserPreferencesContext = createContext<UserPreferencesContextType | undefined>(undefined);

export function UserPreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);

  const isOnboarded = useMemo(() => !!preferences, [preferences]);

  const value = useMemo(() => ({
    preferences,
    setPreferences,
    isOnboarded,
  }), [preferences, isOnboarded]);

  return (
    <UserPreferencesContext.Provider value={value}>
      {children}
    </UserPreferencesContext.Provider>
  );
}

export function useUserPreferences() {
  const context = useContext(UserPreferencesContext);
  if (context === undefined) {
    throw new Error("useUserPreferences must be used within a UserPreferencesProvider");
  }
  return context;
}
