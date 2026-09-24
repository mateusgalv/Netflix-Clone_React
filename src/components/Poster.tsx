import "../styles/Poster.css";

type PosterProps = {
    backdrop_path: string,
}

export default function Poster({ backdrop_path }: PosterProps) {
    const imageUrl = `https://image.tmdb.org/t/p/original${backdrop_path}`;
    return (
        <div className="poster-container">
            <img src={imageUrl}/>
        </div>
    );    
}