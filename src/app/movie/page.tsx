'use client'

import { useEffect, useState } from "react";
interface Movie {
    id: number;
    title: string;
    poster_path: string | null;
    release_date: string;
    vote_average: number;
}
export default function Page() {
    const [movies, setMovies] = useState<Movie[]>([]);
    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const res = await fetch(
                    `https://api.themoviedb.org/3/movie/upcoming?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US&page=1`
                );

                if (!res.ok) throw new Error("Failed to fetch movies");

                const data = await res.json();
                setMovies(data.results);
            } catch (err) {
                console.error("Failed to fetch movies:", err);
            }
        };

        fetchMovies();
    }, []);

    return (
        <div>
            <div className="grid grid-cols-7 overflow-x-auto gap-10 my-10">
                {movies.map((movie: any) => (
                    <div key={movie.id} className="opacity-40 hover:opacity-100 cursor-pointer hover:bg-gray-100/20 p-2 rounded-md gap-3 flex-col flex overflow-hidden">
                        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} className="rounded-md"/>
                        <span className="flex justify-center items-center">{movie.title}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}