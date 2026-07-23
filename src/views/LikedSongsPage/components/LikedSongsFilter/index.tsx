// components
import SearchInput from "../SearchInput";
import SortButton from "../SortButton";

const LikedSongsFilter = () => {
  return (
    <div className="flex items-center gap-4">
      <SearchInput />
      <SortButton />
    </div>
  );
};

export default LikedSongsFilter;
