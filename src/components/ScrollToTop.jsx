import React, { useEffect, useState } from "react";
import { FaAngleUp } from "react-icons/fa";
import styles from "../css/ScrollToTop.module.css";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;

  return (
    <button
      className={styles.scrollToTop}
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Back to top"
    >
      <FaAngleUp size={22} />
    </button>
  );
};

export default ScrollToTop;
