import React, { useState } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AboutCSS from "../css/About.module.css";
import data from "../Data";
import artistCV from "../content/artistCV";
import profileImage from "../assets/profile/profile.jpg";

function About() {
  const [lang, setLang] = useState("en");
  const content = artistCV[lang];

  const handleClick = () => {
    const email = data.AboutEmail;
    const subject = data.AboutEmailSubject;
    const emailLink = document.createElement("a");
    emailLink.href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
    emailLink.click();
  };

  return (
    <>
      <Header />
      <main className={AboutCSS.content}>
        <div className={AboutCSS.imageWrapper}>
          <img src={profileImage} alt={content.name} className={AboutCSS.image} />
        </div>
        <div className={AboutCSS.textWrapper} lang={lang === "kr" ? "ko" : "en"}>
          <div className={AboutCSS.headingRow}>
            <h1>{content.heading}</h1>
            <div
              className={AboutCSS.langSwitcher}
              role="group"
              aria-label="Language selector"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`${AboutCSS.langTab} ${
                  lang === "en" ? AboutCSS.langTabActive : ""
                }`}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
              <span className={AboutCSS.langDivider}>|</span>
              <button
                type="button"
                onClick={() => setLang("kr")}
                className={`${AboutCSS.langTab} ${
                  lang === "kr" ? AboutCSS.langTabActive : ""
                }`}
                aria-pressed={lang === "kr"}
              >
                KR
              </button>
            </div>
          </div>
          <div className={AboutCSS.markdown}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {content.bioParagraphs.join("\n\n")}
            </ReactMarkdown>
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
              {content.careerMarkdown}
            </ReactMarkdown>
          </div>
          <div
            className={AboutCSS.contactInfo}
            dangerouslySetInnerHTML={{ __html: content.contactInfo }}
          />

          <div className="actions">
            <button onClick={handleClick} className="button">
              {content.contactButtonLabel}
            </button>
            <Link
              to="/cv"
              target="_blank"
              rel="noopener noreferrer"
              className="button buttonQuiet"
            >
              {content.downloadLabel}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default About;
