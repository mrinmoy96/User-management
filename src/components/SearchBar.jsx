import { useEffect, useState } from "react";
import { debounce } from "../utils/helpers";
import { useUserContext } from "../context/UserContext";

const SORT_OPTIONS = [
  { value: "name", label: "Name" },
  { value: "email", label: "Email" },
  { value: "department", label: "Department" },
];

const SearchBar = () => {
  const { setSearch, sortBy, setSortBy, sortDir, setSortDir } = useUserContext();
  const [localValue, setLocalValue] = useState("");

  useEffect(() => {
    const debounced = debounce((val) => setSearch(val), 300);
    debounced(localValue);
  }, [localValue, setSearch]);

  return (
    <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <svg
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          placeholder="Search by name or email..."
          aria-label="Search users"
          className="w-full rounded border border-line bg-surface py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-pine"
        />
      </div>

      <div className="flex items-center gap-2">
        <label className="font-mono text-xs uppercase tracking-widest text-muted">
          Sort
        </label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded border border-line bg-surface px-2.5 py-2.5 text-sm text-ink focus:border-pine"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
          aria-label={sortDir === "asc" ? "Sort ascending" : "Sort descending"}
          title={sortDir === "asc" ? "A → Z" : "Z → A"}
          className="rounded border border-line bg-surface px-3 py-2.5 text-sm text-ink hover:border-pine"
        >
          {sortDir === "asc" ? "A→Z" : "Z→A"}
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
