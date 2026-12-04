function Pagination({ currentPage, totalPages, onPageChange, totalItems, pageSize }) {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  // Generate page numbers
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - 1 && i <= currentPage + 1)
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-8 mt-6 border-t border-[#E7DED2]">
      <p className="text-xs text-[#77716A]">
        Showing <span className="font-semibold text-[#171717]">{startItem}</span> to{" "}
        <span className="font-semibold text-[#171717]">{endItem}</span> of{" "}
        <span className="font-semibold text-[#171717]">{totalItems}</span> luxury items
      </p>

      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1.5 text-xs font-medium border border-[#E7DED2] rounded-xs disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#171717] hover:text-white transition"
        >
          Previous
        </button>

        {pages.map((p, idx) =>
          p === "..." ? (
            <span key={`ellipsis-${idx}`} className="px-2 text-xs text-[#77716A]">
              ...
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={`w-8 h-8 text-xs font-semibold rounded-xs border transition ${
                currentPage === p
                  ? "bg-[#171717] text-[#C8A97E] border-[#171717]"
                  : "bg-white text-[#292929] border-[#E7DED2] hover:border-[#C8A97E]"
              }`}
            >
              {p}
            </button>
          )
        )}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1.5 text-xs font-medium border border-[#E7DED2] rounded-xs disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#171717] hover:text-white transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Pagination;
