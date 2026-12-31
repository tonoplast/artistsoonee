import React, { useEffect, useRef } from "react";
import LightboxCSS from "../css/Lightbox.module.css";

const SWIPE_DISTANCE = 50;

// Full-screen viewer. `index` is the open work, `onChange` receives the next one.
function Lightbox({ works, index, onChange, onClose }) {
  const dialogRef = useRef(null);
  const touchStart = useRef(null);
  const work = works[index];

  // Closing the dialog itself returns keyboard focus to the painting that opened it.
  const close = () => dialogRef.current.close();
  const step = (by) => onChange((index + by + works.length) % works.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Fetch the neighbours so next and previous feel immediate.
  useEffect(() => {
    [1, -1].forEach((by) => {
      new Image().src = works[(index + by + works.length) % works.length].src;
    });
  }, [index, works]);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const handleTouchStart = (event) => {
    // Ignore pinch zoom.
    touchStart.current =
      event.touches.length === 1
        ? [event.touches[0].clientX, event.touches[0].clientY]
        : null;
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;
    const [x, y] = touchStart.current;
    const dx = event.changedTouches[0].clientX - x;
    const dy = event.changedTouches[0].clientY - y;
    touchStart.current = null;
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) {
      step(dx < 0 ? 1 : -1);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={LightboxCSS.dialog}
      aria-label="Painting viewer"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <figure className={LightboxCSS.figure}>
        <img key={work.name} src={work.src} alt={work.title || work.alt} draggable="false" />
        <figcaption aria-live="polite">
          <strong>{[work.title, work.year].filter(Boolean).join(", ")}</strong>
          {work.size && <span>{work.size}</span>}
          {work.medium && <span>{work.medium}</span>}
          <small>
            {index + 1} / {works.length}
          </small>
        </figcaption>
      </figure>
      <button className={LightboxCSS.previous} onClick={() => step(-1)} aria-label="Previous painting">
        ‹
      </button>
      <button className={LightboxCSS.next} onClick={() => step(1)} aria-label="Next painting">
        ›
      </button>
      <button className={LightboxCSS.close} onClick={close} aria-label="Close">
        ×
      </button>
    </dialog>
  );
}

export default Lightbox;
