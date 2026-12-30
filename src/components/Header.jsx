import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Squash as Hamburger } from "hamburger-react";
import HeaderCSS from "../css/Header.module.css";
import data from "../Data";
import logo from "../assets/others/logo.svg";

const pages = [
  ["/", "Home"],
  ["/gallery", "Gallery"],
  ["/about", "About"],
  ["/articles", "Articles"],
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={HeaderCSS.header}>
      <Link to="/" onClick={closeMenu} className={HeaderCSS.logo}>
        <img src={logo} alt={data.HeaderTitle} />
      </Link>
      <div className={HeaderCSS.hamburger}>
        <Hamburger
          toggled={menuOpen}
          toggle={setMenuOpen}
          size={26}
          label="Toggle navigation menu"
        />
      </div>
      <nav
        className={`${HeaderCSS.nav} ${menuOpen ? HeaderCSS.navOpen : ""}`}
        aria-label="Main"
      >
        {pages.map(([path, label]) => (
          <NavLink key={path} to={path} end onClick={closeMenu}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;
