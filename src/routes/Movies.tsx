import BigPoster from "../components/BigPoster";
import FilterByGenre from "../components/FilterByGenre";
import ItemCarousel from "../components/ItemCarousel";

import "../styles/routes.css";

export default function Movies() {
    const categories = [
        {name: "Popular", url: "https://api.themoviedb.org/3/movie/popular"},
        {name: "Top Rated", url: "https://api.themoviedb.org/3/movie/top_rated"},
        {name: "Trending", url: "https://api.themoviedb.org/3/trending/movie/day?"}
    ];
   
    return (
        <div className="route-container">
            <section className="filter-section">
                <FilterByGenre type="movie"/>
            </section>
            <section className="trending-section">
                <BigPoster type="movie"/>
            </section>
            <section className="categories-section">
                {
                    categories.map((category, index) => (
                        <div key={index} className="category-container">
                            <span className="text-2xl text-white font-semibold">
                                { category.name }
                            </span>
                            <div className="ItemCarousel-container">
                                <ItemCarousel
                                    url={category.url}
                                />
                            </div>
                        </div>
                    ))
                }
            </section>
        </div>
    );
};


