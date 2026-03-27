import { ReactNode, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';

interface Column<T> {
  header: string;
  accessor: keyof T | ((row: T) => ReactNode);
  className?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchable?: boolean;
  searchKeys?: (keyof T)[];
  pageSize?: number;
}

export function DataTable<T extends object>({
  data,
  columns,
  searchable = true,
  searchKeys = [],
  pageSize = 10,
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const normalizedTerm = searchTerm.trim().toLowerCase();

  const filteredData = searchable
    ? data.filter((item) => {
        if (!normalizedTerm) return true;
        return searchKeys.some((key) => {
          const value = item[key];
          return String(value).toLowerCase().includes(normalizedTerm);
        });
      })
    : data;

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const isDatasetEmpty = data.length === 0;
  const isSearchEmpty = !isDatasetEmpty && filteredData.length === 0;

  useEffect(() => {
    if (totalPages === 0) {
      if (currentPage !== 1) {
        setCurrentPage(1);
      }
      return;
    }

    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentData = filteredData.slice(startIndex, endIndex);

  const getCellValue = (row: T, column: Column<T>): ReactNode => {
    if (typeof column.accessor === 'function') {
      return column.accessor(row);
    }
    const value = row[column.accessor];

    if (value === null || value === undefined) {
      return '';
    }

    if (typeof value === 'object') {
      return JSON.stringify(value);
    }

    return value as ReactNode;
  };

  return (
    <div className="space-y-6 animate-rise">
      {searchable && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-teal-700/70" />
          <input
            type="text"
            placeholder="Search by name, email, university, or subject"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-3 border border-teal-200/70 bg-white/90 rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
          />
        </div>
      )}

      <div className="overflow-x-auto glass-card rounded-2xl border border-white/70">
        <table className="min-w-full divide-y divide-emerald-100/70">
          <thead className="bg-teal-50/80">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className="px-6 py-3 text-left text-[11px] font-semibold text-teal-900 uppercase tracking-[0.16em]"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white/80 divide-y divide-emerald-100/70">
            {currentData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-14 text-center"
                >
                  <p className="text-base font-semibold text-emerald-900">
                    {isDatasetEmpty ? 'No records yet' : 'No matches found'}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    {isDatasetEmpty
                      ? 'Data will appear here once entries are added.'
                      : `No results for "${searchTerm.trim()}". Try a broader search.`}
                  </p>
                  {isSearchEmpty && (
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setCurrentPage(1);
                      }}
                      className="mt-4 inline-flex items-center rounded-lg border border-teal-200 bg-white px-3 py-1.5 text-sm font-medium text-teal-700 hover:bg-teal-50 transition"
                    >
                      Clear search
                    </button>
                  )}
                </td>
              </tr>
            ) : (
              currentData.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-teal-50/70 transition"
                >
                  {columns.map((column, colIndex) => (
                    <td
                      key={colIndex}
                      className={`px-6 py-4 whitespace-nowrap text-sm ${
                        column.className || 'text-slate-900'
                      }`}
                    >
                      {getCellValue(row, column)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-700">
            Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of {filteredData.length}{' '}
            {filteredData.length === 1 ? 'result' : 'results'}
          </p>

          {totalPages > 1 && (
            <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-teal-200 bg-white/90 hover:bg-teal-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 rounded-lg transition ${
                    currentPage === page
                      ? 'bg-teal-700 text-white'
                      : 'border border-teal-200 bg-white/90 hover:bg-teal-50'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-teal-200 bg-white/90 hover:bg-teal-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            </div>
          )}

          {totalPages > 1 && (
            <p className="text-xs uppercase tracking-[0.14em] text-slate-500">
              Page {currentPage} of {totalPages}
            </p>
          )}
          </div>
      )}
    </div>
  );
}
