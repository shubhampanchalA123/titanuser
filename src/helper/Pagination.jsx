import React from "react";

const Pagination = ({ totalPages = 1, currentPage, onPageChange }) => {
  const getPageNumbers = () => {
    const pages = [];

    
    if (totalPages <= 3) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);

      if (currentPage > 4) pages.push("...");

      const startPage = Math.max(2, currentPage - 1);
      const endPage = Math.min(totalPages - 1, currentPage + 1);

      for (let i = startPage; i <= endPage; i++) pages.push(i);

      if (currentPage < totalPages - 2) pages.push("...");

      pages.push(totalPages);
    }


    return pages;
  };

  return (
    <div className="pagination">
      <button
        className="pagination-btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || !totalPages}
      >
        Previous
      </button>

      <ul className="pagination-list">
        {getPageNumbers().map((page, index) => (
          <li
            key={index}
            className={`page-item ${
              page === currentPage ? "active" : ""
            } ${page === "..." ? "dots" : ""}`}
            onClick={() => typeof page === "number" && onPageChange(page)}
          >
            {page}
          </li>
        ))}
      </ul>

      <button
        className="pagination-btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages || !totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;