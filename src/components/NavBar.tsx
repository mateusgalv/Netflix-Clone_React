import { NavLink } from "react-router-dom";

import "../styles/NavBar.css";

export default function NavBar() {
    const tabs = [
        {name: "Início", path: "/"},
        {name: "Séries", path: "/series"},
        {name: "Filmes", path: "/movies"},
        // {name: "Minha Netflix", path: "/"},
        // {name: "Buscar por idiomas", path: "/"}
    ];

    return (
        <nav>
            {
                tabs.map(({name, path}, index) => (
                    <NavLink
                        key={index}
                        to={path}
                        className="nav-opt-container rounded-full "
                    >
                        <span>
                            {name}
                        </span>
                    </NavLink>
                ))
            }
        </nav>
    );
}