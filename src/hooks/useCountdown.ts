"use client";
// libs
import { useEffect, useState } from "react";

const useCountdown = (initialSeconds: number) => {
  const [seconds, setSeconds] = useState<number>(initialSeconds);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const restart = () => setSeconds(initialSeconds);

  return { seconds, isDone: seconds <= 0, restart };
};

export default useCountdown;
