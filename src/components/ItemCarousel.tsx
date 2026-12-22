import { useEffect, useState } from "react"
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
                    <div className="item-container">
                        {
                            items.map((item, index) => (
                                <Poster
                                    key={index}
                                    backdrop_path={item.backdrop_path}
                                />
                            ))
                        }
                    </div>
                )
            }
        </>
    )
}