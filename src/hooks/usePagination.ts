// Objective: Create a hook to manage pagination logic for a list of items.
import { useState } from "react";

// Function Inputs:
// totalItems: The total number of items to be paginated.
// itemsPerPage: The number of items to display per page (default to 10).
// initialPage: The page to start on (default to 1).

function usePagination(
  totalItems: number,
  itemsPerPage: number = 10,
  initialPage: number = 1
) {
  const [currentPage, setCurrentPage] = useState(initialPage);

  // Calculate totalPages correctly (e.g., using Math.ceil).
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Derive a clamped page value for calculations (do not call setState during render).
  const clampedPage =
    totalPages <= 0 ? 1 : Math.min(Math.max(currentPage, 1), totalPages);

  // startIndex (inclusive) and endIndex (exclusive) should be calculated based on the clamped page.
  const startIndex = (clampedPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems); // exclusive

  // itemsOnCurrentPage is the count of items on the current page (end - start).
  const itemsOnCurrentPage = Math.max(0, endIndex - startIndex);

  // Helper navigation functions should respect bounds.
  const nextPage = () =>
    setCurrentPage((p) => Math.min(p + 1, totalPages || p + 1));
  const prevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));

  // Return Values (Object):
  return {
    currentPage: clampedPage, // return the clamped page for consumers
    totalPages,
    startIndex,
    endIndex, // exclusive end index (suitable for Array.prototype.slice)
    itemsOnCurrentPage,
    setPage: setCurrentPage,
    nextPage,
    prevPage,
    canNextPage: clampedPage < totalPages,
    canPrevPage: clampedPage > 1,
  };
}

export default usePagination;
