"use client";

import {
  Dispatch,
  SetStateAction,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import type { IUser } from "../types/types";
import { fetchProfile } from "../lib/getUserData";
import {
  AUTH_HINT_KEY,
  AuthHint,
  clearAuthHint,
  clearToken,
  readAuthHint,
  setToken,
  writeAuthHint,
} from "../lib/auth";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

// Apps read profile fields beyond IUser (e.g. isTester, age), so keep it open.
export type UserData = IUser & Record<string, any>;

interface UserContextProps {
  /** Fetched profile only. null until the profile request succeeds. */
  userData: UserData | null;
  status: AuthStatus;
  isLoggedIn: boolean;
  /** True when authenticated, or while loading with a hint of a previous session. For rendering decisions only, never authorization. */
  looksLoggedIn: boolean;
  /** Last-known user, set only while status === "loading". For UI placeholders, never for logic. */
  hintUser: AuthHint | null;
  /** Kept for existing consumers; same as status === "loading". */
  loading: boolean;
  refetchUserData: () => Promise<void>;
  setUserData: Dispatch<SetStateAction<UserData | null>>;
  login: (token: string) => Promise<void>;
  logout: () => void;
}

const warnNoProvider = () => {
  if (process.env.NODE_ENV !== "production") {
    console.warn(
      "useUserContext() was called outside <UserDataProvider>. Mount the provider at the app root.",
    );
  }
};

export const UserDataContext = createContext<UserContextProps>({
  userData: null,
  status: "unauthenticated",
  isLoggedIn: false,
  looksLoggedIn: false,
  hintUser: null,
  loading: false,
  refetchUserData: async () => warnNoProvider(),
  setUserData: () => warnNoProvider(),
  login: async () => warnNoProvider(),
  logout: () => warnNoProvider(),
});

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const UserDataProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [hintUser, setHintUser] = useState<AuthHint | null>(null);

  const refetchUserData = useCallback(async () => {
    const result = await fetchProfile();

    if (result.state === "ok") {
      setUserData(result.user);
      setStatus("authenticated");
      writeAuthHint(result.user);
    } else if (result.state === "unauthorized") {
      setUserData(null);
      setStatus("unauthenticated");
      clearAuthHint();
    } else {
      // Transient failure: keep whatever we already know instead of flipping the UI.
      setStatus((prev) => (prev === "loading" ? "unauthenticated" : prev));
    }
    setHintUser(null);
  }, []);

  // Read the hint before first paint (client only) so the navbar never shows a
  // logged-out state for a user who is logged in.
  useIsomorphicLayoutEffect(() => {
    setHintUser(readAuthHint());
  }, []);

  useEffect(() => {
    refetchUserData();
  }, [refetchUserData]);

  // Keep tabs in sync: a login/logout in another tab changes the hint key.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== AUTH_HINT_KEY) return;
      if (e.newValue === null) {
        setUserData(null);
        setStatus("unauthenticated");
      } else {
        refetchUserData();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [refetchUserData]);

  const login = useCallback(
    async (token: string) => {
      setToken(token);
      await refetchUserData();
    },
    [refetchUserData],
  );

  const logout = useCallback(() => {
    clearToken();
    clearAuthHint();
    setUserData(null);
    setHintUser(null);
    setStatus("unauthenticated");
  }, []);

  const value = useMemo<UserContextProps>(
    () => ({
      userData,
      status,
      isLoggedIn: status === "authenticated",
      looksLoggedIn:
        status === "authenticated" ||
        (status === "loading" && hintUser !== null),
      hintUser: status === "loading" ? hintUser : null,
      loading: status === "loading",
      refetchUserData,
      setUserData,
      login,
      logout,
    }),
    [userData, status, hintUser, refetchUserData, login, logout],
  );

  return (
    <UserDataContext.Provider value={value}>
      {children}
    </UserDataContext.Provider>
  );
};

export const useUserContext = () => useContext(UserDataContext);

export default useUserContext;
