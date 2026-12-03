"use client";

import { useEffect, useState } from "react";

const setCookie = (
  name: string,
  value: string,
  days: number,
  path: string = "/",
) => {
  if (typeof document !== "undefined") {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)}; path=${path}; expires=${expires};`;
  } else {
    console.error("Cannot set cookie: document is not defined.");
  }
};

const useGetCookieByName = (c_name: string) => {
  const [cookieVal, setCookieVal] = useState<string>();

  useEffect(() => {
    setCookieVal(getCookie(c_name));
  }, []);

  return cookieVal;
};

const getCookie = (c_name: string) => {
  if (typeof document !== "undefined") {
    const cookie = document.cookie;
    const ls = cookie.split(";");
    const reqCookie = ls.find((c) => c.trim().startsWith(`${c_name}=`));
    if (reqCookie) {
      return reqCookie.split("=")[1];
    }
  }
  return "";
};

const deleteCookie = (name: string) => {
  if (typeof document !== "undefined") {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  } else {
    console.error("Cannot delete cookie: document is not defined.");
  }
};

const deleteAllCookies = () => {
  if (typeof document !== "undefined") {
    const cookies = document.cookie.split(";");

    cookies.forEach((cookie) => {
      const cookieName = cookie.split("=")[0].trim();
      document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    });
  }
};

const CookieHelper = {
  getCookie,
  deleteCookie,
  deleteAllCookies,
  setCookie,
  useGetCookieByName,
};

export default CookieHelper;
export {
  getCookie,
  deleteCookie,
  deleteAllCookies,
  setCookie,
  useGetCookieByName,
};
