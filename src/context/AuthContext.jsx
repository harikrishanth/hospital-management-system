import { createContext, useEffect, useMemo, useState } from "react";

export const AuthContext = createContext(null);

const STORAGE_KEY = "hms.auth";

// Demo directory used until a real auth API is wired up. Any password
// works in this mock — swap `login()` below for a real services/authService
// call when the backend is ready.
const DEMO_ACCOUNTS = {
  "admin@hms.dev": { name: "Ava Reyes", role: "admin", branch: "Central Campus" },
  "doctor@hms.dev": { name: "Dr. Priya Nair", role: "doctor", branch: "Central Campus" },
  "nurse@hms.dev": { name: "Sam Okafor", role: "nurse", branch: "Central Campus" },
  "frontdesk@hms.dev": { name: "Lena Cho", role: "frontdesk", branch: "Central Campus" },
  "pharmacist@hms.dev": { name: "Marco Silva", role: "pharmacist", branch: "Central Campus" },
  "labtech@hms.dev": { name: "Ines Bauer", role: "labtech", branch: "Central Campus" },
  "billing@hms.dev": { name: "Owen Park", role: "billing", branch: "Central Campus" },
  "hr@hms.dev": { name: "Nadia Rossi", role: "hr", branch: "Central Campus" },
  "patient@hms.dev": { name: "Jordan Blake", role: "patient", branch: "Central Campus" },
  "superadmin@hms.dev": { name: "Riley Chen", role: "superadmin", branch: "All Branches" },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoading(false);
  }, []);

  async function login(email, _password, roleOverride) {
    const account = DEMO_ACCOUNTS[email.toLowerCase()] || {
      name: email.split("@")[0],
      role: roleOverride || "patient",
      branch: "Central Campus",
    };
    const nextUser = { email, token: `demo-token-${Date.now()}`, ...account };
    setUser(nextUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    return nextUser;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  const value = useMemo(
    () => ({
      user,
      role: user?.role || null,
      token: user?.token || null,
      isAuthenticated: Boolean(user),
      loading,
      login,
      logout,
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
