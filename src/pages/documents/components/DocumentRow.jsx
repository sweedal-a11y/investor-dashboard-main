import { useRef } from "react";
import "./DocumentRow.css";
import DocumentPreviewModal from "./DocumentPreviewModal";

export default function DocumentRow({ document, onPreview, onDownload }) {
  const previewButtonRef = useRef(null);
  const getStatusBadge = () => {
    if (document.status === "verified") {
      return (
        <div className="em-document-row-status em-document-row-status--verified">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 3L4.5 8.5L2 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Verified
        </div>
      );
    } else {
      return (
        <div className="em-document-row-status em-document-row-status--pending">
          Pending
        </div>
      );
    }
  };

  const handlePreviewClick = (e) => {
    e.stopPropagation(); // Prevent row click
    // Pass document and button ref to parent
    onPreview(document, previewButtonRef);
  };

  const handleDownloadClick = (e) => {
    e.stopPropagation(); // Prevent row click
    onDownload(document);
  };

  return (
    <div className="em-document-row">
      <div className="em-document-row-icon">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 2V8H20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 13H8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 17H8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 9H9H8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="em-document-row-content">
        <div className="em-document-row-header">
          <h3 className="em-document-row-name">{document.name}</h3>
          {getStatusBadge()}
        </div>

        <div className="em-document-row-meta">
          <span className="em-document-row-meta-item">
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_365_658)">
                <path
                  d="M10 10C10.2652 10 10.5196 9.89464 10.7071 9.70711C10.8947 9.51957 11 9.26522 11 9V4C11 3.73478 10.8947 3.48043 10.7071 3.29289C10.5196 3.10536 10.2652 3 10 3H6.05003C5.88279 3.00164 5.7178 2.96131 5.57018 2.88269C5.42256 2.80407 5.29701 2.68969 5.20503 2.55L4.80003 1.95C4.70898 1.81173 4.58502 1.69824 4.43928 1.6197C4.29354 1.54116 4.13058 1.50003 3.96503 1.5H2.00003C1.73481 1.5 1.48046 1.60536 1.29292 1.79289C1.10539 1.98043 1.00003 2.23478 1.00003 2.5V9C1.00003 9.26522 1.10539 9.51957 1.29292 9.70711C1.48046 9.89464 1.73481 10 2.00003 10H10Z"
                  stroke="#8D8D99"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_365_658">
                  <rect width="12" height="12" fill="white" />
                </clipPath>
              </defs>
            </svg>

            {document.category}
          </span>
          <span className="em-document-row-meta-item">
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_365_662)">
                <path
                  d="M5.00006 6V5.5"
                  stroke="#8D8D99"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M5.00006 9V8"
                  stroke="#8D8D99"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M5.00006 3.5V3"
                  stroke="#8D8D99"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M6.99994 1V3C6.99994 3.26522 7.1053 3.51957 7.29283 3.70711C7.48037 3.89464 7.73472 4 7.99994 4H9.99994"
                  stroke="#8D8D99"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.75006 11H9.00006C9.26528 11 9.51963 10.8946 9.70717 10.7071C9.8947 10.5196 10.0001 10.2652 10.0001 10V3.5L7.50006 1H3.00006C2.73484 1 2.48049 1.10536 2.29295 1.29289C2.10542 1.48043 2.00006 1.73478 2.00006 2V10C2.0001 10.1775 2.04738 10.3518 2.13706 10.505"
                  stroke="#8D8D99"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M4.99994 11C5.55222 11 5.99994 10.5523 5.99994 10C5.99994 9.44772 5.55222 9 4.99994 9C4.44765 9 3.99994 9.44772 3.99994 10C3.99994 10.5523 4.44765 11 4.99994 11Z"
                  stroke="#8D8D99"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_365_662">
                  <rect width="12" height="12" fill="white" />
                </clipPath>
              </defs>
            </svg>
            {document.sizeMB} MB
          </span>
          <span className="em-document-row-meta-item">
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_365_671)">
                <path
                  d="M3.99994 1V3"
                  stroke="#8D8D99"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M8.00006 1V3"
                  stroke="#8D8D99"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M9.5 2H2.5C1.94772 2 1.5 2.44772 1.5 3V10C1.5 10.5523 1.94772 11 2.5 11H9.5C10.0523 11 10.5 10.5523 10.5 10V3C10.5 2.44772 10.0523 2 9.5 2Z"
                  stroke="#8D8D99"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M1.5 5H10.5"
                  stroke="#8D8D99"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_365_671">
                  <rect width="12" height="12" fill="white" />
                </clipPath>
              </defs>
            </svg>

            {document.uploadDate}
          </span>
        </div>
      </div>

      <div className="em-document-row-actions">
        <button
          ref={previewButtonRef}
          className="em-document-row-action"
          onClick={handlePreviewClick}
          aria-label="Preview document"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 10C1 10 4 4 10 4C16 4 19 10 19 10C19 10 16 16 10 16C4 16 1 10 1 10Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10 12.5C11.3807 12.5 12.5 11.3807 12.5 10C12.5 8.61929 11.3807 7.5 10 7.5C8.61929 7.5 7.5 8.61929 7.5 10C7.5 11.3807 8.61929 12.5 10 12.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          className="em-document-row-action"
          onClick={handleDownloadClick}
          aria-label="Download document"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 12.5V2.5M10 12.5L6.66667 9.16667M10 12.5L13.3333 9.16667M2.5 17.5H17.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          className="em-document-row-action"
          onClick={(e) => e.stopPropagation()}
          aria-label="Share document"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 6.66667C16.3807 6.66667 17.5 5.54738 17.5 4.16667C17.5 2.78595 16.3807 1.66667 15 1.66667C13.6193 1.66667 12.5 2.78595 12.5 4.16667C12.5 5.54738 13.6193 6.66667 15 6.66667Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5 12.5C6.38071 12.5 7.5 11.3807 7.5 10C7.5 8.61929 6.38071 7.5 5 7.5C3.61929 7.5 2.5 8.61929 2.5 10C2.5 11.3807 3.61929 12.5 5 12.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15 18.3333C16.3807 18.3333 17.5 17.214 17.5 15.8333C17.5 14.4526 16.3807 13.3333 15 13.3333C13.6193 13.3333 12.5 14.4526 12.5 15.8333C12.5 17.214 13.6193 18.3333 15 18.3333Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7.15833 11.0083L12.8417 7.325M7.15833 8.99167L12.8417 12.675"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
