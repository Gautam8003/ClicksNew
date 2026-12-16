import { createContext, useContext } from "react";

export const MediaContext = createContext(null);

export function useMedia() {
  const ctx = useContext(MediaContext);
  if (!ctx) {
    throw new Error("useMedia must be used within a MediaProvider");
  }
  return ctx;
}
