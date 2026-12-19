"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

interface UIState {
  mobileMenuOpen: boolean;
  lightboxOpen: boolean;
  bookSectionInView: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  setLightboxOpen: (open: boolean) => void;
  setBookSectionInView: (inView: boolean) => void;
}

const UIStateContext = createContext<UIState | null>(null);

export function UIStateProvider({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [bookSectionInView, setBookSectionInView] = useState(false);

  return (
    <UIStateContext.Provider
      value={{
        mobileMenuOpen,
        lightboxOpen,
        bookSectionInView,
        setMobileMenuOpen,
        setLightboxOpen,
        setBookSectionInView,
      }}
    >
      {children}
    </UIStateContext.Provider>
  );
}

export function useUIState() {
  const context = useContext(UIStateContext);
  if (!context) {
    throw new Error("useUIState must be used within a UIStateProvider");
  }
  return context;
}

export function useSetMobileMenuOpen() {
  const { setMobileMenuOpen } = useUIState();
  return setMobileMenuOpen;
}

export function useSetLightboxOpen() {
  const { setLightboxOpen } = useUIState();
  return setLightboxOpen;
}
