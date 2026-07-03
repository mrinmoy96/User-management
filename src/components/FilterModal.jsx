import { useEffect, useRef, useState } from "react";
import { useUserContext } from "../context/UserContext";

const FilterModal = () => {
  const { filters, setFilters, applyFilters, resetFilters } = useUserContext();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (field) => (e) => {
    setFilters((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const activeCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded border border-line bg-surface px-3.5 py-2.5 text-sm text-ink hover:border-pine"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
          />
        </svg>
        Filters
        {activeCount > 0 && (
          <span className="rounded-full bg-pine px-1.5 py-0.5 text-[10px] font-medium text-white">
            {activeCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-20 mt-2 w-72 rounded border border-line bg-surface p-4 shadow-lg">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">
            Filter records
          </p>
          <div className="space-y-3">
            <FilterField
              label="First name"
              value={filters.firstName}
              onChange={handleChange("firstName")}
            />
            <FilterField
              label="Last name"
              value={filters.lastName}
              onChange={handleChange("lastName")}
            />
            <FilterField label="Email" value={filters.email} onChange={handleChange("email")} />
            <FilterField
              label="Department"
              value={filters.department}
              onChange={handleChange("department")}
            />
          </div>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => {
                applyFilters();
                setOpen(false);
              }}
              className="flex-1 rounded bg-pine px-3 py-2 text-sm font-medium text-white hover:bg-pine-dark"
            >
              Apply
            </button>
            <button
              type="button"
              onClick={resetFilters}
              className="flex-1 rounded border border-line px-3 py-2 text-sm text-ink hover:border-pine"
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const FilterField = ({ label, value, onChange }) => (
  <label className="block">
    <span className="mb-1 block text-xs text-muted">{label}</span>
    <input
      type="text"
      value={value}
      onChange={onChange}
      className="w-full rounded border border-line bg-surface px-2.5 py-2 text-sm text-ink focus:border-pine"
    />
  </label>
);

export default FilterModal;
