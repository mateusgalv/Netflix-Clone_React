import { useEffect, useState } from "react"

import "../styles/FilterByGenre.css";

type FilterByGenreProps = {
    type: string
}

type Genre = {
    id?: number
    name?: string
}

export default function FilterByGenre({type}: FilterByGenreProps) {
    const [genres, setGenres] = useState<Genre[]>([{}]);
    const [open, setOpen] = useState(false);

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
        }
    };

    useEffect(() => {

        const fetchGenre = async () => {
            const url = `https://api.themoviedb.org/3/genre/${type}/list?language=pt-br`;

            const response = await fetch(url, options);
            const data = await response.json();

            setGenres(data.genres);
        }

        fetchGenre();
    }, []);


    const handleGenre = (genreId: any) => {
        const url = `https://api.themoviedb.org/3/discover/movie?with_genres=${genreId}`;
        
        const fetchByGenre = async () => {
            const response = await fetch(url, options);
            const data = await response.json();
        
            console.log(data);
        }

        fetchByGenre();
    }

    return (
        <div className="filter-container text-2xl text-white font-semibold">
            <span>{ type == 'tv' ? "Séries" : "Filmes" }</span>
            <div
                className={`filter-btn text-lg ${open && "actived"}`}
                onClick={() => setOpen(!open)}
            >
                Gêneros {open ? "▴" : "▾"}
            </div>
            {
                open && (
                    <div className="filter-list text-lg">
                        {genres.map((genre) => (
                            <div
                                key={genre.id}
                                className="filter-item"
                                onClick={() => {
                                    console.log(genre.name);
                                    setOpen(false);
                                    handleGenre(genre.id);
                                }}
                            >
                                {genre.name}
                            </div>
                        ))}
                    </div>
                )
            }
        </div>
    )
}