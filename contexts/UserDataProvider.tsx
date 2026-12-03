"use client";

import { createContext, useContext } from "react";

export type AuthStatus = "unauthenticated";
export type UserData = Record<string, any> | null;

interface UserContextProps {
  userData: any;
  status: AuthStatus;
  isLoggedIn: false;
  looksLoggedIn: false;
  hintUser: any;
  loading: false;
  refetchUserData: () => Promise<void>;
  setUserData: (v: any) => void;
  login: (token: string) => Promise<void>;
  logout: () => void;
}

export const UserDataContext = createContext<UserContextProps>({
  userData: null,
  status: "unauthenticated",
  isLoggedIn: false,
  looksLoggedIn: false,
  hintUser: null,
  loading: false,
  refetchUserData: async () => {},
  setUserData: () => {},
  login: async () => {},
  logout: () => {},
});

export const useUserContext = () => useContext(UserDataContext);
export default useUserContext;
