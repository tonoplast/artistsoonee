import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { FaDownload, FaEye, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import PDFViewerCSS from '../css/PDFViewer.module.css';

const PDFViewer = ({ pdfs, externalUrl, title, description, category, date }) => {
  const [openPdf, setOpenPdf] = useState(null);

  const openModal = async ({ language, file }) => {
    try {
      const pdfModule = await import(`../assets/articles/${file}`);
      setOpenPdf({ language, url: pdfModule.default });
    } catch (error) {
      console.error('Error loading PDF:', error);
      alert('The PDF could not be loaded. Please try again.');
    }
  };

  const closeModal = () => setOpenPdf(null);

  return (
    <div className={PDFViewerCSS.articleCard}>
      <div className={PDFViewerCSS.articleInfo}>
        <div className={PDFViewerCSS.category}>{category}</div>
        <h3 className={PDFViewerCSS.title}>{title}</h3>
        <p className={PDFViewerCSS.description}>{description}</p>
        <div className={PDFViewerCSS.date}>{date}</div>
      </div>
      
      <div className="actions">
        {externalUrl ? (
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button"
          >
            <FaExternalLinkAlt /> Read Article
          </a>
        ) : (
          pdfs.map((pdf) => (
            <button key={pdf.file} className="button" onClick={() => openModal(pdf)}>
              <FaEye /> {pdf.language}
            </button>
          ))
        )}
      </div>

      {/* Modal for PDF viewing - rendered outside container */}
      {openPdf && createPortal(
        <div className={PDFViewerCSS.modalOverlay} onClick={closeModal}>
          <div className={PDFViewerCSS.modal} onClick={(e) => e.stopPropagation()}>
            <div className={PDFViewerCSS.modalHeader}>
              <h3>{title} ({openPdf.language})</h3>
              <button className={PDFViewerCSS.closeButton} onClick={closeModal} aria-label="Close">
                <FaTimes />
              </button>
            </div>
            
            <div className={PDFViewerCSS.pdfContainer}>
              <iframe src={openPdf.url} title={title} className={PDFViewerCSS.pdfFrame} />
            </div>
            
            <div className={PDFViewerCSS.modalFooter}>
              <a
                className="button buttonQuiet"
                href={openPdf.url}
                download={`${title} (${openPdf.language}).pdf`}
              >
                <FaDownload /> Download PDF
              </a>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default PDFViewer;
