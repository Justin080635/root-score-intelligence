import type { ReactNode } from 'react';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  unitLabel?: string;
  align?: 'left' | 'right';
  numeric?: boolean;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  caption: string;
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  emptyMessage: string;
  emptyDetail?: string;
}

export function DataTable<T>({
  caption,
  columns,
  rows,
  getRowKey,
  emptyMessage,
  emptyDetail,
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-[#DDE3DD] bg-[#F7F6F0]/80">
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={`px-4 py-3 text-xs font-semibold text-[#202B27] whitespace-nowrap sm:px-5 ${
                  column.align === 'right' ? 'text-right' : 'text-left'
                }`}
              >
                <span>{column.header}</span>
                {column.unitLabel ? (
                  <span className="ml-1.5 font-[family-name:var(--font-mono)] text-[11px] font-normal text-[#65736C]">
                    ({column.unitLabel})
                  </span>
                ) : null}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#DDE3DD]/75 bg-white">
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-10 text-center sm:px-5"
              >
                <p className="text-sm font-semibold text-[#202B27]">
                  {emptyMessage}
                </p>
                {emptyDetail ? (
                  <p className="mx-auto mt-1 max-w-xl text-xs leading-relaxed text-[#65736C]">
                    {emptyDetail}
                  </p>
                ) : null}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={getRowKey(row)}
                className="h-12 transition-colors duration-150 hover:bg-[#F7F6F0]/70"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-4 py-3 text-sm text-[#202B27] sm:px-5 ${
                      column.align === 'right' ? 'text-right' : 'text-left'
                    } ${
                      column.numeric
                        ? 'font-[family-name:var(--font-mono)] text-xs tabular-nums'
                        : ''
                    }`}
                  >
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
