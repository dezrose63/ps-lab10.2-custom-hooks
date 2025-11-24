import { useState } from "react";
import usePagination from "../hooks/usePagination";

function PaginationDemo() {
  const [items] = useState(
    Array.from({ length: 100 }, (_, i) => "Item " + (i + 1))
  );

  const [itemsPerPage, setItemsPerPage] = useState(10);

  const {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    setPage,
    nextPage,
    prevPage,
    canNextPage,
    canPrevPage,
  } = usePagination(items.length, itemsPerPage);

  // TODO: map over the currentItems and show each item in the jsx
  // `endIndex` is exclusive now so we can slice directly.
  const currentItems = items.slice(startIndex, endIndex);

  // TODO:

  return (
    <div>
      <h2>Pagination Demo</h2>
      <div>
        <select
          value={itemsPerPage}
          onChange={(e) => setItemsPerPage(parseInt(e.target.value))}
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="15">15</option>
          <option value="20">20</option>
        </select>

        <div>Total Items: {items.length}</div>
      </div>

      <div>
        <ul>
          {currentItems.map((item, idx) => (
            <li key={startIndex + idx} style={{ padding: "0.25rem 0" }}>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <nav
        aria-label="Pagination"
        style={{
          marginTop: "1rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <button
          onClick={prevPage}
          disabled={!canPrevPage}
          aria-label="Previous page"
        >
          Prev
        </button>

        {/* Page numbers */}
        <div>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setPage(page)}
              aria-current={page === currentPage ? "page" : undefined}
              style={{
                fontWeight: page === currentPage ? "700" : "400",
                margin: "0 0.25rem",
              }}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          onClick={nextPage}
          disabled={!canNextPage}
          aria-label="Next page"
        >
          Next
        </button>
      </nav>
    </div>
  );
}

export default PaginationDemo;
