import React from 'react'

type PaginationProps = {
  currentPage: number;
  onPageChange: (page: number) => void;
  totalPages: number;
}

export default function Pagination({ currentPage, onPageChange, totalPages }: PaginationProps) {
  if (totalPages <= 1) return null;

  const renderPagination = () => (
    <div className="flex justify-center gap-2 mt-8">
      {Array.from({ length: totalPages }, (_, idx) => (
        <button
          key={idx + 1}
          className={`px-3 py-1 cursor-pointer rounded font-medium transition transform ${
            currentPage === idx + 1
              ? "bg-[#d3a550] text-[#121110] shadow-lg scale-105"
              : "bg-[#ebe7d0] text-[#121110] hover:bg-[#d01110] hover:text-white hover:scale-105"
          }`}
          onClick={() => onPageChange(idx + 1)}
        >
          {idx + 1}
        </button>
      ))}
    </div>
  );

  return <>{renderPagination()}</>;
}
