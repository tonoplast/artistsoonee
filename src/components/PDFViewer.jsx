import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FaDownload, FaEye, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import PDFViewerCSS from '../css/PDFViewer.module.css';

const PDFViewer = ({ pdfUrl, externalUrl, title, description, category, date }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pdfFile, setPdfFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load PDF file dynamically
  useEffect(() => {
    const loadPdfFile = async () => {
      try {
        setIsLoading(true);
        // Extract filename from pdfUrl
        const filename = pdfUrl.split('/').pop();
        const pdfModule = await import(`../assets/articles/${filename}`);
        setPdfFile(pdfModule.default);
      } catch (error) {
        console.error('Error loading PDF:', error);
        setPdfFile(null);
      } finally {
        setIsLoading(false);
      }
    };

    if (pdfUrl) {
      loadPdfFile();
    } else {
      setPdfFile(null);
    }
  }, [pdfUrl]);

  const handleDownload = () => {
    if (pdfFile) {
      const link = document.createElement('a');
      link.href = pdfFile;
      link.download = title.replace(/\s+/g, '_') + '.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert('PDF file not found. Please check if the file exists.');
    }
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  if (isLoading) {
    return (
      <div className={PDFViewerCSS.articleCard}>
        <div className={PDFViewerCSS.loading}>Loading PDF...</div>
      </div>
    );
  }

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
          <>
            <button
              className="button"
              onClick={openModal}
            >
              <FaEye /> View
            </button>
            <button
              className="button buttonQuiet"
              onClick={handleDownload}
            >
              <FaDownload /> Download
            </button>
          </>
        )}
      </div>

      {/* Modal for PDF viewing - rendered outside container */}
      {isModalOpen && createPortal(
        <div className={PDFViewerCSS.modalOverlay} onClick={closeModal}>
          <div className={PDFViewerCSS.modal} onClick={(e) => e.stopPropagation()}>
            <div className={PDFViewerCSS.modalHeader}>
              <h3>{title}</h3>
              <button className={PDFViewerCSS.closeButton} onClick={closeModal} aria-label="Close">
                <FaTimes />
              </button>
            </div>
            
            <div className={PDFViewerCSS.pdfContainer}>
              {pdfFile ? (
                <iframe
                  src={pdfFile}
                  title={title}
                  className={PDFViewerCSS.pdfFrame}
                  onLoad={() => {
                    // PDF viewer will handle page loading
                  }}
                  onError={() => {
                    alert('PDF file could not be loaded. Please check if the file exists.');
                  }}
                />
              ) : (
                <div className={PDFViewerCSS.pdfError}>
                  <p>PDF file not found: {pdfUrl.split('/').pop()}</p>
                  <p>Please ensure the file exists in src/assets/articles/</p>
                </div>
              )}
            </div>
            
            <div className={PDFViewerCSS.modalFooter}>
              <button 
                className="button buttonQuiet"
                onClick={handleDownload}
              >
                <FaDownload /> Download PDF
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default PDFViewer;
