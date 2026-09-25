"use client";
// libs
import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  document.addEventListener("visibilitychange", onChange);

  return () => document.removeEventListener("visibilitychange", onChange);
};

const getSnapshot = () => document.visibilityState === "visible";

const getServerSnapshot = () => true;

const useIsDocumentVisible = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export default useIsDocumentVisible;
