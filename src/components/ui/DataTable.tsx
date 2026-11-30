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
  onRowClick?: (row: T) => void;
  isRowSelected?: (row: T) => boolean;
  mobileCardRender?: (row: T) => ReactNode;
}

export function DataTable<T>({
  caption,
  columns,
  rows,
  getRowKey,
  emptyMessage,
  emptyDetail,
  onRowClick,
  isRowSelected,
  mobileCardRender,
}: DataTableProps<T>) {
  return (
    <div>
      {mobileCardRender ? (
        <div className="divide-y divide-[#DDE3DD]/80 md:hidden">
          {rows.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-semibold text-[#202B27]">{emptyMessage}</p>
              {emptyDetail ? (
                <p className="mx-auto mt-1 max-w-xl text-xs leading-relaxed text-[#4A5851]">
                  {emptyDetail}
                </p>
              ) : null}
            </div>
          ) : (
            rows.map((row) => {
              const selected = isRowSelected?.(row) ?? false;
              return (
                <div
                  key={getRowKey(row)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={`p-4 transition-colors ${
                    selected ? 'bg-[#E9EFE8]/65' : 'bg-white'
                  } ${onRowClick ? 'cursor-pointer hover:bg-[#F7F6F0]' : ''}`}
                >
                  {mobileCardRender(row)}
                </div>
              );
            })
          )}
        </div>
      ) : null}

      <div className={mobileCardRender ? 'hidden overflow-x-auto md:block' : 'overflow-x-auto'}>
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-[#DDE3DD] bg-[#F7F6F0]/95">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`px-4 py-3 text-xs font-semibold tracking-tight text-[#4A5851] whitespace-nowrap sm:px-5 ${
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
          <tbody className="divide-y divide-[#E9EFE8] bg-white">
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
                    <p className="mx-auto mt-1 max-w-xl text-xs leading-relaxed text-[#4A5851]">
                      {emptyDetail}
                    </p>
                  ) : null}
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const selected = isRowSelected?.(row) ?? false;
                return (
                  <tr
                    key={getRowKey(row)}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={`min-h-[52px] transition-colors duration-150 ${
                      selected
                        ? 'bg-[#E9EFE8]/65'
                        : 'hover:bg-[#E9EFE8]/35'
                    } ${onRowClick ? 'cursor-pointer' : ''}`}
                  >
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className={`px-4 py-3.5 text-sm text-[#202B27] sm:px-5 ${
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
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
