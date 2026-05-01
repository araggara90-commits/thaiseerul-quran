import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const STORAGE_KEY = "thaiseerul_auth";
const SESSION_KEY = "thaiseerul_session";

// Default PIN — in production, this comes from backend settings
const DEFAULT_PIN = "4411";

interface AuthContextValue {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (pin: string) => Promise<boolean>;
  logout: () => void;
  currentPin: string;
  updatePin: (oldPin: string, newPin: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function getStoredPin(): string {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as { pin: string };
      return parsed.pin || DEFAULT_PIN;
    }
  } catch {
    // ignore
  }
  return DEFAULT_PIN;
}

function getSession(): boolean {
  try {
    const session = sessionStorage.getItem(SESSION_KEY);
    return session === "true";
  } catch {
    return false;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPin, setCurrentPin] = useState<string>(DEFAULT_PIN);

  useEffect(() => {
    // Restore session on mount
    const session = getSession();
    const pin = getStoredPin();
    setCurrentPin(pin);
    setIsAuthenticated(session);
    setIsLoading(false);
  }, []);

  const login = useCallback(async (pin: string): Promise<boolean> => {
    const stored = getStoredPin();
    if (pin === stored) {
      setIsAuthenticated(true);
      sessionStorage.setItem(SESSION_KEY, "true");
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    sessionStorage.removeItem(SESSION_KEY);
  }, []);

  const updatePin = useCallback((oldPin: string, newPin: string): boolean => {
    const stored = getStoredPin();
    if (oldPin !== stored) return false;
    if (newPin.length !== 4 || !/^\d{4}$/.test(newPin)) return false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ pin: newPin }));
      setCurrentPin(newPin);
      return true;
    } catch {
      return false;
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        login,
        logout,
        currentPin,
        updatePin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthContext must be used inside AuthProvider");
  return ctx;
}
