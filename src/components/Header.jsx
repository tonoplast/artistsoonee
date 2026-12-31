import React, { useEffect, useRef, useState } from "react";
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
  const headerRef = useRef(null);
  const closeMenu = () => setMenuOpen(false);

  // The open phone menu covers the page, so the page behind it is switched off.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const header = headerRef.current;
    const behind = [...header.parentElement.children].filter((el) => el !== header);
    const desktop = window.matchMedia("(min-width: 761px)");
    const handleKeyDown = (event) => event.key === "Escape" && closeMenu();

    behind.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", closeMenu);
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", closeMenu);
    };
  }, [menuOpen]);

  return (
    <header className={HeaderCSS.header} ref={headerRef}>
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
