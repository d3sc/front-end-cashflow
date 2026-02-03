import React from "react";
import { useTransaction } from "../context/TransactionContext";

export default function ButtonNav() {
  const { setCurrentPage, currentPage, maxPage } = useTransaction();
  //   console.log(currentPage);
  //   console.log(maxPage);
  return (
    <div className="flex justify-between items-center w-2/4 max-md:w-10/12 mt-5">
      <button
        className="btn btn-soft btn-secondary"
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage <= 1}
      >
        PREV
      </button>
      <h2>
        Page {currentPage} of {maxPage}
      </h2>
      <button
        className="btn btn-soft btn-primary"
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage == maxPage}
      >
        NEXT
      </button>
    </div>
  );
}
