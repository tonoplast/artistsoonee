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

        <section className={HomeCSS.catalogue}>
          <img src={`${data.CatalogueUrl}files/thumb/1.jpg`} alt="" loading="lazy" />
          <div>
            <h2>Light Beyond Silence</h2>
            <p>
              The new catalogue brings together twenty years of SooNee's work,
              from 2006 to 2026.
            </p>
            <a
              href={data.CatalogueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              Read it online
            </a>
          </div>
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
