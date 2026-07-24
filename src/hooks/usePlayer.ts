// libs
import { useContext } from "react";
// components
import { PlayerContext } from "@/contexts/PlayerProvider";

const usePlayer = () => useContext(PlayerContext);

export default usePlayer;
