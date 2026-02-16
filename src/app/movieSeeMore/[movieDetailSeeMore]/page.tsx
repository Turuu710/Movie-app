import { MovieCard } from "@/app/components/MovieCard";

export type movieId = {
  title: string;
  star: string;
  vote_average: number;
  poster_path: string;
  overview: string;
  id: number;
  release_date: number;
};
const movieDetail = async (movieId: string) => {
  const responseDetail = await fetch(
    `https://api.themoviedb.org/3/movie/${movieDetailSeeMore}?language=en-US@page=1`,
    {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer${process.env.NEXT_MY_API_KEY}`,
      },
      cache: "no-store",
    }
  );

  const detailMovies = await responseDetail.json();

  return detailMovies;
};

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ movieDetailSeeMore: string }>;
}) {
  const { movieDetailSeeMore } = await params;
  const movie: movieId[] = await movieDetail(movieDetailSeeMore);

  return (
    <div className="w-full h-full flex justify-center items-center text-white">
      <MovieCard key={movie.id} />
      <div className="w-7xl h-full flex flex-col md:p-10 p-4">
        <div className="w-full h-15 flex justify-start items-center border-b border-gray-600">
          <p className="text-2xl font-bold">Movie Details</p>
        </div>
        <div className="w-full h-full flex justify-center items-center mt-10">
          <div className="flex flex-col md:flex-row justify-center items-center gap-10">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt=""
              className="md:w-64 md:h-96 w-48 h-72 rounded-lg"
            />
            <div className="flex flex-col md:w-2/3 w-full">
              <p className="text-3xl font-bold mb-4">{movie.title}</p>
              <p className="text-base mb-2">
                <span className="font-semibold">Release Date:</span>{" "}
                {movie.release_date}
              </p>
              <p className="text-base mb-2">
                <span className="font-semibold">Rating:</span>{" "}
                {movie.vote_average} / 10
              </p>
              <p className="text-base mb-4">
                <span className="font-semibold">Overview:</span>{" "}
                {movie.overview}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
