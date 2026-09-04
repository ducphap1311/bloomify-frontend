"use client";
// libs
import { createContext, useContext, useRef } from "react";

interface ISearchFocusValue {
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  focusSearch: () => void;
}

const SearchFocusContext = createContext<ISearchFocusValue | null>(null);

export const SearchFocusProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const focusSearch = () => searchInputRef.current?.focus();

  return (
    <SearchFocusContext.Provider value={{ searchInputRef, focusSearch }}>
      {children}
    </SearchFocusContext.Provider>
  );
};

export const useSearchFocus = () => {
  const context = useContext(SearchFocusContext);
  if (!context) {
    throw new Error("useSearchFocus must be used within SearchFocusProvider");
  }

  return context;
};
