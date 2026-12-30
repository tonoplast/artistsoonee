import React from "react";
import FooterCSS from "../css/Footer.module.css";
import data from "../Data";
import { FaGlobe, FaInstagram, FaFacebookF, FaFacebookSquare, FaEnvelope } from "react-icons/fa";

const links = [
  ["Instagram", "https://instagram.com/Artistsoonee", FaInstagram],
  ["Facebook profile", "https://facebook.com/soonhee.lee.31542", FaFacebookF],
  ["Facebook page", "https://facebook.com/Artistsoonee", FaFacebookSquare],
  ["ADAGP", "https://www.adagp.fr/en/identities/carte-numerique/1164242", FaGlobe],
];

function Footer() {
  return (
    <footer className={FooterCSS.footer}>
      <div className={FooterCSS.social}>
        {links.map(([label, url, Icon]) => (
          <a key={url} href={url} aria-label={label} target="_blank" rel="noopener noreferrer">
            <Icon size={22} />
          </a>
        ))}
        <a href={`mailto:${data.AboutEmail}`} aria-label="Email">
          <FaEnvelope size={22} />
        </a>
      </div>
      <p>{data.FooterText}</p>
      <small>
        Designed by <a href="https://github.com/tonoplast">tonoplast</a>
      </small>
    </footer>
  );
}

export default Footer;
