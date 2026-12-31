import React, { useEffect, useMemo, useRef, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Lightbox from "../components/Lightbox";
import ScrollToTop from "../components/ScrollToTop";
import GalleryCSS from "../css/Gallery.module.css";
import { galleryWorks } from "../works";

const years = [...new Set(galleryWorks.map((work) => work.year))];

function Gallery() {
  const [activeYear, setActiveYear] = useState(years[0]);
  const [openIndex, setOpenIndex] = useState(null);
  const worksRef = useRef(null);
  const timelineRef = useRef(null);

  // Highlight the year whose section crosses the upper part of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActiveYear(current.target.dataset.year);
      },
      { rootMargin: "-25% 0px -74% 0px" }
    );
    worksRef.current
      .querySelectorAll("section")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // The timeline scrolls sideways on phones and down on short screens, so keep
  // the active year in view.
  useEffect(() => {
    const timeline = timelineRef.current;
    const link = timeline.querySelector("[aria-current]");
    timeline.scrollLeft =
      link.offsetLeft - (timeline.clientWidth - link.offsetWidth) / 2;
    timeline.scrollTop =
      link.offsetTop - (timeline.clientHeight - link.offsetHeight) / 2;
  }, [activeYear]);

  // Built once, because it holds every painting and never changes.
  const sections = useMemo(
    () =>
      years.map((year) => (
        <section key={year} id={`y${year}`} data-year={year}>
          <h2>{year}</h2>
          <div className={GalleryCSS.rows}>
            {galleryWorks.map(
              (work, index) =>
                work.year === year && (
                  <button
                    key={work.name}
                    style={{ "--ratio": work.width / work.height }}
                    onClick={() => setOpenIndex(index)}
                    aria-label={`View ${work.title || work.alt}`}
                  >
                    <img
                      src={work.thumb}
                      alt=""
                      width={work.width}
                      height={work.height}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  </button>
                )
            )}
          </div>
        </section>
      )),
    []
  );

  return (
    <>
      <Header />
      <main className={GalleryCSS.main}>
        <h1>Gallery</h1>
        <div className={GalleryCSS.layout}>
          <nav className={GalleryCSS.timeline} ref={timelineRef} aria-label="Years">
            {years.map((year) => (
              <a
                key={year}
                href={`#y${year}`}
                aria-current={year === activeYear ? "true" : undefined}
              >
                {year}
              </a>
            ))}
          </nav>

          <div ref={worksRef}>
            {sections}
          </div>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
      {openIndex !== null && (
        <Lightbox
          works={galleryWorks}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}

export default Gallery;
