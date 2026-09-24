import { useEffect, useState } from "react";

import "../styles/Movies.css"
import ItemCarousel from "../components/ItemCarousel";

export default function Movies() {
    const categories = [
        {name: "Popular", url: "https://api.themoviedb.org/3/movie/popular"},
        {name: "Top Rated", url: "https://api.themoviedb.org/3/movie/top_rated"}
    ];
   
    return (
        <div className="movies-container">
            {
                categories.map((category, index) => (
                    <div key={index} className="category-container">
                        <span className="text-2xl text-white font-semibold">
                            { category.name }
                        </span>
                        <ItemCarousel
                            url={category.url}
                        />
                    </div>
                ))
            }
        </div>
    );
};


