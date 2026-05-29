/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { ArrowUpDown, ChevronLeft, ChevronRight, Search, SlidersHorizontal } from "lucide-react";

export interface DataTableColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  /**
   * Column definitions listing key associations
   */
  columns: DataTableColumn<T>[];
  /**
   * Data rows representation
   */
  data: T[];
  /**
   * Enable optional text search box
   * @default true
   */
  searchable?: boolean;
  /**
   * Optional placeholder for search input box
   */
  searchPlaceholder?: string;
  /**
   * Number of rows shown per page
   * @default 10
   */
  pageSize?: number;
}

/**
 * Forge UI DataTable component supporting responsive sorting, search filtering, and pagination.
 */
export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  searchable = true,
  searchPlaceholder = "Search in tables...",
  pageSize = 5,
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState<keyof T | "">("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);

  // 1. Filtering logic matches key strings to lowercase text searches
  const filteredData = useMemo(() => {
    if (!searchTerm) return data;
    return data.filter((row) => {
      return Object.values(row).some((val) =>
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  }, [data, searchTerm]);

  // 2. Sorting logic sorts strings, numbers, and basic assets
  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    const sorted = [...filteredData].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
      }

      const aStr = String(aVal).toLowerCase();
      const bStr = String(bVal).toLowerCase();

      return sortOrder === "asc"
        ? aStr.localeCompare(bStr)
        : bStr.localeCompare(aStr);
    });
    return sorted;
  }, [filteredData, sortKey, sortOrder]);

  // 3. Paginate filtered/sorted items
  const totalPages = Math.ceil(sortedData.length / pageSize);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const handleSort = (key: keyof T) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
    setCurrentPage(1); // Reset to first page
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Search Bar Utilities */}
      {searchable && (
        <div className="relative flex items-center max-w-sm">
          <div className="absolute left-3 text-[var(--forge-muted-fg)] pointer-events-none select-none">
            <Search className="h-4 w-4" />
          </div>
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="
              pl-9 pr-4 py-2 text-sm w-full bg-[var(--forge-background)] text-[var(--forge-foreground)]
              border border-[var(--forge-border)] rounded-[var(--forge-radius-md)] outline-none
              focus:ring-2 focus:ring-offset-2 focus:ring-[var(--forge-ring)] focus:border-[var(--forge-ring)]
            "
          />
        </div>
      )}

      {/* Grid viewport */}
      <div className="overflow-x-auto border border-[var(--forge-border)] rounded-[var(--forge-radius-lg)] bg-[var(--forge-background)]">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-[var(--forge-border)] bg-[var(--forge-secondary)]/50 text-xs uppercase tracking-wider font-semibold text-[var(--forge-muted-fg)]">
              {columns.map((col) => (
                <th key={col.key} className="p-4 select-none align-middle">
                  {col.sortable ? (
                    <button
                      onClick={() => handleSort(col.key)}
                      className="inline-flex items-center gap-1.5 hover:text-[var(--forge-foreground)] transition-colors cursor-pointer text-xs font-semibold uppercase tracking-wider text-left bg-transparent border-none outline-none"
                    >
                      <span>{col.header}</span>
                      <ArrowUpDown className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <span>{col.header}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          
          <tbody className="divide-y divide-[var(--forge-border)]">
            {paginatedData.length > 0 ? (
              paginatedData.map((row, idx) => (
                <tr
                  key={row.id || idx}
                  className="hover:bg-[var(--forge-secondary)]/20 transition-colors text-[var(--forge-foreground)]"
                >
                  {columns.map((col) => (
                    <td key={col.key} className="p-4 align-middle">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="p-8 text-center text-sm text-[var(--forge-muted-fg)] select-none"
                >
                  No matching record entries found in server data query.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Bottom Panel */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-2 px-2 select-none">
          <p className="text-xs text-[var(--forge-muted-fg)] font-medium">
            Showing Page <span className="font-semibold text-[var(--forge-foreground)]">{currentPage}</span> of{" "}
            <span className="font-semibold text-[var(--forge-foreground)]">{totalPages}</span>
          </p>
          
          <div className="inline-flex items-center gap-1.5">
            <button
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className="
                p-2 border border-[var(--forge-border)] rounded-[var(--forge-radius-sm)]
                bg-[var(--forge-background)] hover:bg-[var(--forge-secondary)] transition-colors cursor-pointer
                disabled:opacity-50 disabled:pointer-events-none text-[var(--forge-foreground)]
              "
              aria-label="Goto previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              className="
                p-2 border border-[var(--forge-border)] rounded-[var(--forge-radius-sm)]
                bg-[var(--forge-background)] hover:bg-[var(--forge-secondary)] transition-colors cursor-pointer
                disabled:opacity-50 disabled:pointer-events-none text-[var(--forge-foreground)]
              "
              aria-label="Goto next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
