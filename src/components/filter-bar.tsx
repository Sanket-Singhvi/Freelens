"use client";

interface FilterBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  status?: string;
  onStatusChange?: (value: string) => void;
  statusOptions?: string[];
}

export function FilterBar({
  query,
  onQueryChange,
  status,
  onStatusChange,
  statusOptions = ["All"],
}: FilterBarProps) {
  return (
    <div className="grid gap-3 rounded-2xl border border-sky-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto]">
      <input
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search by role, category, city, gear..."
        className="w-full rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-slate-700 outline-none ring-sky-300/50 placeholder:text-slate-400 focus:ring"
      />
      {onStatusChange ? (
        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
          className="w-full rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-slate-700 outline-none ring-sky-300/50 focus:ring md:w-auto"
        >
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : null}
    </div>
  );
}
