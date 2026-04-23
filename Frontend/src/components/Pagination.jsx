import React from "react";

export default function Pagination({ page, setPage, total, perPage }) {
  const totalPage = Math.ceil(total / perPage);

  return (
    <div style={{ marginTop: "15px", textAlign: "center" }}>
      
      <button 
        onClick={() => setPage(page - 1)} 
        disabled={page === 1}
      >
        Prev
      </button>

      <span style={{ margin: "0 10px" }}>
        Page {page} / {totalPage}
      </span>

      <button 
        onClick={() => setPage(page + 1)} 
        disabled={page === totalPage}
      >
        Next
      </button>

    </div>
  );
}