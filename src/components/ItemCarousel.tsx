import { useEffect, useRef, useState } from "react"
import Poster from "./Poster";

import "../styles/ItemCarousel.css";

type ItemCarouselProps = {
    url: string
};

type Item = {
    backdrop_path: string
};

export default function ItemCarousel({ url }: ItemCarouselProps) {
    const [loading, setLoading] = useState(true);
    const [items, setItems] = useState<Item[]>([]);

    const carouselRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (!carouselRef.current) return;

        carouselRef.current.scrollBy({
            left: direction == "left" ? - 100 : 100,
            behavior: "smooth",
        });

        console.log(carouselRef);
    }

    useEffect(() => {
        const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
            }
        };

        const fetchItems = async () => {
            const response = await fetch(url, options);
            const data = await response.json();
            setItems(data.results);
            setLoading(false);
            // console.log(data.results);
        };   
        
        fetchItems();
    }, []);

    return (
        <>
            {
                loading ? (
                    <div className="item-placeholder"></div>
                ) : (
                    <div className="carousel-container">
                        <button
                            className="carousel-arrow carousel-arrow-left"
                            onClick={() => scroll("left")}
                        >
                            <span className="text-2xl font-bold">&lt;</span>
                        </button>

                        <div className="item-container" ref={carouselRef}>
                        {
                            items.map((item, index) => (
                                <Poster
                                key={index}
                                backdrop_path={item.backdrop_path}
                                />
                            ))
                        }
                        </div>
                        <button
                            className="carousel-arrow carousel-arrow-right"
                            onClick={() => scroll("right")}
                        >
                            <span className="text-2xl font-bold">&gt;</span>
                        </button>
                    </div>
                )
            }
        </>
    )
}