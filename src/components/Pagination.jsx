const PAGE_SIZES = [10, 25, 50, 100];

const Pagination = ({ page, totalPages, pageSize, setPage, setPageSize, totalCount }) => {
  const start = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalCount);

  const pageNumbers = () => {
    const nums = [];
    const windowSize = 1;
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - page) <= windowSize) {
        nums.push(i);
      } else if (nums[nums.length - 1] !== "...") {
        nums.push("...");
      }
    }
    return nums;
  };

  return (
    <div className="flex flex-col gap-4 border-t border-line bg-paper px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted">
        Showing {start}-{end} of {totalCount}
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            Per page
          </span>
          {PAGE_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => {
                setPageSize(size);
                setPage(1);
              }}
              className={`rounded px-2 py-1 text-sm ${
                pageSize === size
                  ? "bg-pine text-white"
                  : "text-muted hover:bg-line/60"
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="rounded border border-line px-3 py-1.5 text-sm text-ink hover:border-pine disabled:opacity-40"
          >
            Previous
          </button>
          {pageNumbers().map((n, idx) =>
            n === "..." ? (
              <span key={`ellipsis-${idx}`} className="px-1 text-sm text-muted">
                …
              </span>
            ) : (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={`h-8 w-8 rounded text-sm ${
                  n === page ? "bg-pine text-white" : "text-ink hover:bg-line/60"
                }`}
              >
                {n}
              </button>
            )
          )}
          <button
            type="button"
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="rounded border border-line px-3 py-1.5 text-sm text-ink hover:border-pine disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
