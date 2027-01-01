import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Lightbox from "../components/Lightbox";
import HomeCSS from "../css/Home.module.css";
import data from "../Data";
import { homeWorks } from "../works";

function Home() {
  const [openIndex, setOpenIndex] = useState(null);
  const [hero, ...selected] = homeWorks;

  return (
    <>
      <Header />
      <main className={HomeCSS.main}>
        <section className={HomeCSS.hero}>
          <button onClick={() => setOpenIndex(0)} aria-label={`View ${hero.title || hero.alt}`}>
            <img src={hero.src} alt="" draggable="false" />
          </button>
          <div className={HomeCSS.intro}>
            <h1>
              SooNee
              <span lang="ko">이순희</span>
            </h1>
            <p>{data.HomeIntro}</p>
            <div className="actions">
              <Link to="/gallery" className="button">
                View the gallery
              </Link>
              <Link to="/about" className="button buttonQuiet">
                About the artist
              </Link>
            </div>
            {hero.title && (
              <small>
                Shown: {hero.title}, {hero.year}, {hero.size}
              </small>
            )}
          </div>
        </section>

        {new Date() < new Date(data.Exhibition.end) && (
          <section className={HomeCSS.exhibition}>
            <h2>Exhibition: {data.Exhibition.title}</h2>
            <p>{data.Exhibition.description}</p>
            <p>{data.Exhibition.dates}</p>
            <p>{data.Exhibition.venue}</p>
          </section>
        )}

        <section>
          <h2>Selected works</h2>
          <div className={HomeCSS.works}>
            {selected.map((work, index) => (
              <button key={work.name} onClick={() => setOpenIndex(index + 1)}>
                <img
                  src={work.thumb}
                  alt={work.title ? "" : work.alt}
                  loading="lazy"
                  draggable="false"
                />
                {work.title && <strong>{work.title}, {work.year}</strong>}
                {work.size && <small>{work.size}</small>}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2>In print</h2>
          <ul className={HomeCSS.shelf}>
            {data.Publications.map(({ title, description, image, url, linkText }) => (
              <li key={url}>
                <img src={image} alt="" loading="lazy" />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="button">
                    {linkText}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Recent awards</h2>
          <ul className={HomeCSS.awards}>
            {data.HomeAwards.map(({ year, name }) => (
              <li key={year}>
                <span>{year}</span>
                <span lang="fr">{name}</span>
              </li>
            ))}
          </ul>
          <Link to="/about">Full career history</Link>
        </section>

        <Link to="/media" className={HomeCSS.watch}>
          <FaPlay size={12} /> Watch her story
        </Link>
      </main>
      <Footer />
      {openIndex !== null && (
        <Lightbox
          works={homeWorks}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}

export default Home;
