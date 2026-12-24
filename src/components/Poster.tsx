import { useState } from "react";
import "../styles/Poster.css";

type PosterProps = {
    name: string,
    overview: string,
    genre_ids: number[],
    backdrop_path: string,
}

export default function Poster({ name, overview, backdrop_path }: PosterProps) {
    const [isHovered, setIsHovered] = useState(false);
    
    const imageUrl = `https://image.tmdb.org/t/p/original${backdrop_path}`;

    return (
        <div
            className={`poster-container ${isHovered ? 'hovered' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}    
        >
            {
                isHovered ? (
                    <div className="hovered-big-poster flex-column">
                        <img src={imageUrl} alt={name} />
                        <div className="poster-info">
                            <button className="rounded-full">play</button>
                            <span className="poster-name">{name}</span>
                            <span className="poster-overview">{overview}</span>
                        </div>
                    </div>
                ) : (
                    <div className="small-poster">
                        <img src={imageUrl} alt={name} />
                    </div>
                )
            }
        </div>
    );    
}