import { useMemo, useState } from "react";
import EmptyState from "./EmptyState.jsx";
import { TableSkeleton } from "./LoadingSkeleton.jsx";

// Sortable / filterable / paginated table used across nearly every module.
// `columns`: [{ key, label, render?(row), sortable? }]
export default function DataTable({
  columns,
  data = [],
  loading = false,
  searchable = true,
  searchPlaceholder = "Search…",
  pageSize = 8,
  emptyTitle = "No records found",
  emptyMessage = "Try adjusting your search or filters.",
  toolbarRight,
  onRowClick,
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!query) return data;
    const q = query.toLowerCase();
    return data.filter((row) => columns.some((col) => String(row[col.key] ?? "").toLowerCase().includes(q)));
  }, [data, query, columns]);

  const sorted = useMemo(() => {
    if (!sort.key) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      if (av == null) return 1;
      if (bv == null) return -1;
      if (av < bv) return sort.dir === "asc" ? -1 : 1;
      if (av > bv) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [filtered, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageRows = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function toggleSort(col) {
    if (!col.sortable && col.sortable !== undefined) return;
    setSort((prev) => (prev.key === col.key ? { key: col.key, dir: prev.dir === "asc" ? "desc" : "asc" } : { key: col.key, dir: "asc" }));
  }

  return (
    <div className="card">
      {(searchable || toolbarRight) && (
        <div className="table-toolbar">
          {searchable ? (
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            />
          ) : <span />}
          {toolbarRight}
        </div>
      )}
      <div className="table-wrap">
        {loading ? (
          <TableSkeleton rows={5} />
        ) : pageRows.length === 0 ? (
          <EmptyState icon="🔍" title={emptyTitle} message={emptyMessage} />
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col.key} onClick={() => toggleSort(col)}>
                    {col.label}
                    {sort.key === col.key ? (sort.dir === "asc" ? " ↑" : " ↓") : ""}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageRows.map((row, i) => (
                <tr key={row.id ?? i} onClick={() => onRowClick?.(row)} style={onRowClick ? { cursor: "pointer" } : undefined}>
                  {columns.map((col) => (
                    <td key={col.key}>{col.render ? col.render(row) : row[col.key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {!loading && sorted.length > 0 && (
        <div className="table-pagination">
          <span>{sorted.length} record{sorted.length !== 1 ? "s" : ""} · page {currentPage} of {totalPages}</span>
          <div className="pager-btns">
            <button type="button" className="btn btn-sm" disabled={currentPage <= 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
            <button type="button" className="btn btn-sm" disabled={currentPage >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
          </div>
        </div>
      )}
    </div>
  );
}
