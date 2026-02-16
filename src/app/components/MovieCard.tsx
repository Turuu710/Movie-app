import Footer from "./Footer";
import { Popular } from "./Popular";
import { TopRated } from "./TopRated";
import { Upcoming } from "./UpcomingMovies";

export const MovieCard = () => {
  return (
    <div className="flex flex-col gap-y-13">
      <Upcoming />
      <Popular />
      <TopRated />
      <Footer />
    </div>
  );
};
