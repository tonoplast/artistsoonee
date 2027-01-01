import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PDFViewer from '../components/PDFViewer';
import MediaCSS from '../css/Media.module.css';
import data from '../Data';

function Media() {
  const sortedArticles = [...data.Articles].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredArticles, setFilteredArticles] = useState(sortedArticles);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredArticles(sortedArticles);
    } else {
      setFilteredArticles(
        sortedArticles.filter(article => article.category === selectedCategory)
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory]);

  const categories = ['all', ...new Set(data.Articles.map(article => article.category))];

  const getCategoryDisplayName = (category) => {
    const categoryNames = {
      'all': 'All',
      'press': 'Press Coverage',
      'interview': 'Interviews',
      'review': 'Reviews',
      'catalog': 'Catalogues and Essays',
      'statement': 'Artist Statements'
    };
    return categoryNames[category] || category;
  };

  return (
    <>
      <Header />
      
      <main className={MediaCSS.content}>
        <div>
          <h1>Media & Press</h1>
          <p className={MediaCSS.subtitle}>
            Video, press coverage, essays and catalogues about SooNee's work and exhibitions.
          </p>
        </div>

        <section className={MediaCSS.video}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${data.Video.youtubeId}`}
            title={data.Video.title}
            loading="lazy"
            allow="encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <div>
            <h2>{data.Video.title}</h2>
            <p>{data.Video.description}</p>
            <p>
              A short film by{" "}
              <a href={data.Video.creditUrl} target="_blank" rel="noopener noreferrer">
                {data.Video.credit}
              </a>
            </p>
          </div>
        </section>

        <div>
          <div className={MediaCSS.filterButtons}>
            {categories.map(category => (
              <button
                key={category}
                className={`${MediaCSS.filterButton} ${
                  selectedCategory === category ? MediaCSS.activeFilter : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {getCategoryDisplayName(category)}
              </button>
            ))}
          </div>
        </div>

        <div>
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article) => (
              <PDFViewer
                key={article.title}
                pdfs={article.pdfs}
                externalUrl={article.externalUrl}
                title={article.title}
                description={article.description}
                category={getCategoryDisplayName(article.category)}
                date={article.date}
              />
            ))
          ) : (
            <div className={MediaCSS.noResults}>
              <p>No articles found in this category.</p>
            </div>
          )}
        </div>

      </main>
      <Footer />
    </>
  );
}

export default Media;
