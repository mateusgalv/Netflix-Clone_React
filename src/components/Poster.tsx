import { useState } from "react";
import "../styles/Poster.css";
import { PlayIcon } from "./PlayIcon";
import { AddIcon } from "./AddIcon";
import { LikeIcon } from "./LikeIcon";
import { ExpandIcon } from "./ExpandIcon";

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
                            <div className="poster-info-btn-container">
                                <div className="poster-info-btn-container-left">
                                    <button className="play-btn rounded-full">
                                        <PlayIcon size={30}/>
                                    </button>
                                    <button className="other-btn rounded-full">
                                        {/* Botão de adicionar ou remover da Lista */}
                                        <AddIcon size={25}/>
                                        {/* <RemoveIcon/> */}
                                    </button>
                                    <button className="other-btn rounded-full">
                                        <LikeIcon size={25}/>
                                    </button>
                                </div>
                                <div className="poster-info-btn-container-right">
                                    <button className="other-btn rounded-full">
                                        <ExpandIcon size={25}/>
                                    </button>
                                </div>
                            </div>
                            <div className="poster-info-info-container">

                            </div>
                            <div className="poster-info-genre-container">
                                
                            </div>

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