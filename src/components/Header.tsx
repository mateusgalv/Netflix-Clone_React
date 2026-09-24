import NavBar from "./NavBar";

import logo from "../assets/logo.png";
import "../styles/Header.css";

export default function Header() {
    return (
        <div className="header-container">
            <section className="header-section">
                <img
                    className="logo-img"
                    alt="Netflix Clone Logo"
                    src={logo}
                />
                <NavBar />
            </section>
            <section className="header-section">
                <h1>Lupa</h1>
                <h1>Sino</h1>
                <h1>User</h1>
            </section>
        </div>
    );
}