import { useEffect, useState } from "react";

import "../styles/BigPoster.css";

type BigPosterProps = {
    type: string;
}

type Item = {
    title: string,
    overview: string,
    release_date: string,
    backdrop_path: string
};

export default function BigPoster({ type }: BigPosterProps) {
    const emptyItem = {
        title: '',
        overview: '',
        release_date: '',
        backdrop_path: ''
    };
    
    const [loading, setLoading] = useState(true);
    const [item, setItem] = useState<Item>(emptyItem);
    
        useEffect(() => {
            const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
                }
            };
    
            const fetchItem = async () => {
                const url = `https://api.themoviedb.org/3/trending/${type}/day?`

                try {
                    const response = await fetch(url, options);
                    const data = await response.json();
                    const trending = data.results[0];
                    const aux = {
                        title: trending.original_title,
                        overview: trending.overview,
                        release_date: trending.release_date,
                        backdrop_path: trending.backdrop_path
                    }
    
                    setItem(aux);
                    setLoading(false);
                    console.log(aux);
                } catch {
                    console.log('Erro fetchItem BigPoster');
                }
            };   
            
            fetchItem();
        }, []);


    return (
        <div>
            {
                loading ? (
                    <div className="big-poster-placeholder">
                        Loading...
                    </div>
                ) : (
                    <div className="big-poster-container">
                        <img
                            src={`https://image.tmdb.org/t/p/original${item.backdrop_path}`}
                            className=""
                        />
                        <span>{item.title}</span>
                    </div>
                    
                )
            }
        </div>
    );
}