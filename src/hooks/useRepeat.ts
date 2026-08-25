// libs
import { useEffect, useRef, useState } from "react";

const useRepeat = () => {
  const [isPlayerRepeat, setIsPlayerRepeat] = useState<boolean>(false);
  const isRepeatRef = useRef(isPlayerRepeat);

  useEffect(() => {
    isRepeatRef.current = isPlayerRepeat;
  }, [isPlayerRepeat]);

  const toggleRepeat = () => setIsPlayerRepeat((prev) => !prev);

  return { isPlayerRepeat, isRepeatRef, toggleRepeat };
};

export default useRepeat;
