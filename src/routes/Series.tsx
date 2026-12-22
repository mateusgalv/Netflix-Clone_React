import BigPoster from "../components/BigPoster";
import FilterByGenre from "../components/FilterByGenre";
import ItemCarousel from "../components/ItemCarousel";

import "../styles/routes.css";

export default function Series() {
    const categories = [
        {name: "Today", url: "https://api.themoviedb.org/3/tv/airing_today"},
        {name: "This Week", url: "https://api.themoviedb.org/3/tv/on_the_air"},
        {name: "Popular", url: "https://api.themoviedb.org/3/tv/popular"},
        {name: "Top Rated", url: "https://api.themoviedb.org/3/tv/top_rated"}
    ];
   
    return (
        <div className="route-container">
            <section className="filter-section">
                <FilterByGenre type="tv"/>
            </section>
            <section className="trending-section">
                <BigPoster type="tv"/>
            </section>
            <section className="categories-section">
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
            </section>
        </div>
    );
}