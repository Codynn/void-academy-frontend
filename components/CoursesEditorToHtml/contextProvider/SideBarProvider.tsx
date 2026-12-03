"use client";
import React, { createContext, useReducer, useRef, useState } from "react";

export const SidebarContext = createContext<any>(null);

const SideBarProvider = ({ children }: { children: React.ReactNode }) => {
  const [coursesSidebar, setCoursesSidebar] = useState<any>(true);

  const initialState = {
    coursesSidebar: true,
  };

  return (
    <SidebarContext.Provider
      value={{
        coursesSidebar,
        setCoursesSidebar,
      }}
    >
      
      {children}
    </SidebarContext.Provider>
  );
};

export default SideBarProvider;
