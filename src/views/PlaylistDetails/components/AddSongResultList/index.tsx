// types
import type { IAddSongResult, ISong } from "@/types/common";
// components
import AddSongResultItem from "../AddSongResultItem";

const AddSongResultList = ({
  results,
  added,
  pending,
  onAdd,
  className
}: {
  results: IAddSongResult[];
  added: string[];
  pending: string[];
  onAdd: (song: ISong) => void;
  className?: string;
}) => {
  return (
    <div className={className}>
      {results.map((song) => (
        <AddSongResultItem
          key={song.videoId}
          song={song}
          isAdded={!!song.isInPlaylist || added.includes(song.videoId)}
          isPending={pending.includes(song.videoId)}
          onAdd={() => onAdd(song)}
        />
      ))}
    </div>
  );
};

export default AddSongResultList;
