// components
import RecentlyPlayedHeader from "../../components/RecentlyPlayedHeader";
import RecentlyPlayedBody from "../../components/RecentlyPlayedBody";

const RecentlyPlayed = () => {
  return (
    <section className="bg-card flex flex-col gap-4 rounded-xl border p-4 md:p-6">
      <RecentlyPlayedHeader />
      <RecentlyPlayedBody />
    </section>
  );
};

export default RecentlyPlayed;
