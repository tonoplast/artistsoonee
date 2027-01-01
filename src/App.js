import React, { useEffect } from "react";
import { BrowserRouter as Router, Navigate, Routes, Route, useLocation } from "react-router-dom";
import "./index.css";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import CV from "./pages/CV";
import Media from "./pages/Media";
import NotFound from "./pages/NotFound";

// Without this, a link in the footer opens the next page already scrolled down.
// Links such as /gallery#y2019 go to that section instead.
function StartAtTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
    // The browser handles hash links within a page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
  return null;
}

const App = () => {
  useEffect(() => {
    const handleContextMenu = (event) => {
      event.preventDefault();
    };

    document.addEventListener("contextmenu", handleContextMenu);
    // Cleanup the event listener on component unmount
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);

  return (
    <ErrorBoundary>
      <div className="App">
        <Router>
          <StartAtTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/cv" element={<CV />} />
            <Route path="/media" element={<Media />} />
            <Route path="/articles" element={<Navigate to="/media" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </div>
    </ErrorBoundary>
  );
};

export default App;
