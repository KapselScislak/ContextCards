import { createContext, useContext } from "react";

export const DecksContext = createContext(null);

export function useDecks() {
  const context = useContext(DecksContext);

  if (!context) {
    throw new Error("useDecks must be used within DecksProvider");
  }

  return context;
}
