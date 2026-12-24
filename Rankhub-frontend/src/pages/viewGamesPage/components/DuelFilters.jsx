import React from "react";
import PropTypes from "prop-types";

const DuelFilters = ({
  dateSortOrder,
  onDateSortToggle,
  searchValue,
  onSearchChange,
  onClearFilters,
}) => {
  return (
    <section className="py-6 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          Filter Duels
        </h2>
        <button
          onClick={onClearFilters}
          className="text-xs font-bold text-primary flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-sm">
            filter_list_off
          </span>
          {"Clear Filters"}
        </button>
      </div>

      <button
        type="button"
        onClick={onDateSortToggle}
        aria-label={`Sort by date: ${dateSortOrder === "newest" ? "newest first" : "oldest first"}`}
        className="px-4 py-2 rounded-full text-xs font-bold transition-colors bg-white dark:bg-on-surface/5 border border-slate-200 dark:border-on-surface/10"
      >
        <span className="material-symbols-outlined align-middle text-sm mr-1">
          {dateSortOrder === "newest" ? "south" : "north"}
        </span>
        {dateSortOrder === "newest" ? "Newest first" : "Oldest first"}
      </button>

      <div className="relative">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">
          search
        </span>
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-on-surface/5 border border-slate-200 dark:border-on-surface/10 text-sm focus:ring-primary focus:border-primary"
          placeholder="Search duels by name..."
        />
      </div>
    </section>
  );
};

DuelFilters.propTypes = {
  dateSortOrder: PropTypes.oneOf(["newest", "oldest"]).isRequired,
  onDateSortToggle: PropTypes.func.isRequired,
  searchValue: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  onClearFilters: PropTypes.func.isRequired,
};

export default DuelFilters;
