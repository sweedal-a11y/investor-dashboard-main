import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "./DocumentPreviewModal.css";

export default function DocumentPreviewModal({ doc, onClose, onDownload, previewButtonRef }) {
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  // If no doc, don't render anything
  if (!doc) {
    return null;
  }

  // Focus trap and ESC key handler
  useEffect(() => {
    // Save previous focus (preview button ref takes priority)
    previousFocusRef.current = previewButtonRef?.current || doc.activeElement;

    // Focus modal on open
    if (modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    }

    // Lock body scroll
    doc.body.style.overflow = "hidden";

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    // Focus trap
    const handleTab = (e) => {
      if (!modalRef.current) return;

      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey) {
        if (doc.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (doc.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    doc.addEventListener("keydown", handleEscape);
    doc.addEventListener("keydown", handleTab);

    return () => {
      doc.removeEventListener("keydown", handleEscape);
      doc.removeEventListener("keydown", handleTab);
      doc.body.style.overflow = "";
      // Restore previous focus
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    };
  }, [onClose]);

  const handleShare = async () => {
    const shareData = {
      title: doc.name,
      text: `Check out this document: ${doc.name}`,
      url: `${window.location.origin}/documents?preview=${doc.id}`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy link to clipboard
      try {
        await navigator.clipboard.writeText(shareData.url);
        // Could show a toast here, but since no toast prop, perhaps alert or something
        alert('Link copied to clipboard!');
      } catch (err) {
        console.log('Error copying link:', err);
      }
    }
  };

  const getStatusBadge = () => {
    if (doc.status === "verified") {
      return (
        <div className="em-modal-status em-modal-status--verified">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Verified
        </div>
      );
    } else {
      return (
        <div className="em-modal-status em-modal-status--pending">
          Pending
        </div>
      );
    }
  };

  const modalContent = (
    <div
      className="em-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="em-modal-container" ref={modalRef}>
        <div className="em-modal-header">
          <div className="em-modal-header-text">
            <h2 id="modal-title" className="em-modal-title">{doc.name}</h2>
            <p className="em-modal-subtitle">Document preview and details</p>
          </div>
          <button
            className="em-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="em-modal-content">
          <div className="em-modal-preview">
            <div className="em-modal-preview-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M10 9H9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="em-modal-preview-label">Document Preview</p>
            <p className="em-modal-preview-filename">{doc.name}</p>
          </div>

          <div className="em-modal-details">
            <div className="em-modal-details-grid">
              <div className="em-modal-detail-item">
                <span className="em-modal-detail-label">Category</span>
                <span className="em-modal-detail-value">{doc.category}</span>
              </div>
              <div className="em-modal-detail-item">
                <span className="em-modal-detail-label">Upload Date</span>
                <span className="em-modal-detail-value">{doc.uploadDate}</span>
              </div>
              <div className="em-modal-detail-item">
                <span className="em-modal-detail-label">File Size</span>
                <span className="em-modal-detail-value">{doc.sizeMB} MB</span>
              </div>
              <div className="em-modal-detail-item">
                <span className="em-modal-detail-label">Status</span>
                {getStatusBadge()}
              </div>
            </div>
          </div>
        </div>

        <div className="em-modal-footer">
          <button
            className="em-modal-btn em-modal-btn--outline"
            onClick={handleShare}
            aria-label="Share document"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5.33333C13.1046 5.33333 14 4.4379 14 3.33333C14 2.22876 13.1046 1.33333 12 1.33333C10.8954 1.33333 10 2.22876 10 3.33333C10 4.4379 10.8954 5.33333 12 5.33333Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4 10C5.10457 10 6 9.10457 6 8C6 6.89543 5.10457 6 4 6C2.89543 6 2 6.89543 2 8C2 9.10457 2.89543 10 4 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 14.6667C13.1046 14.6667 14 13.7712 14 12.6667C14 11.5621 13.1046 10.6667 12 10.6667C10.8954 10.6667 10 11.5621 10 12.6667C10 13.7712 10.8954 14.6667 12 14.6667Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5.73333 9.06667L10.2667 6.26667M5.73333 6.93333L10.2667 9.73333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Share
          </button>
          
          <button
            className="em-modal-btn em-modal-btn--primary"
            onClick={onDownload}
            aria-label="Download document"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 11.3333V1.33333M8 11.3333L5.33333 8.66667M8 11.3333L10.6667 8.66667M2.66667 14.6667H13.3333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Download
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, window.document.body);
}