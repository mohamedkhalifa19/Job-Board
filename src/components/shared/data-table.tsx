import { cn } from "@/lib/utils";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
  className?: string;
  /** Hide this column's label when rendered as a mobile card row (e.g. for a title/avatar column). */
  hideLabelOnMobile?: boolean;
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  onRowClick,
  className,
}: {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  className?: string;
}) {
  return (
    <div className={cn("surface-card overflow-hidden", className)}>
      {/* Desktop / tablet table */}
      <table className="hidden w-full text-left md:table">
        <thead className="border-b border-slate-200 bg-surface-container-low">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-lg py-sm text-label-sm uppercase tracking-wide text-on-surface-variant"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={rowKey(row)}
              onClick={() => onRowClick?.(row)}
              className={cn(
                "border-b border-slate-200 last:border-0",
                onRowClick && "cursor-pointer hover:bg-surface-container-low",
              )}
            >
              {columns.map((col) => (
                <td key={col.key} className={cn("px-lg py-md text-body-sm", col.className)}>
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile stacked cards */}
      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row) => (
          <div
            key={rowKey(row)}
            onClick={() => onRowClick?.(row)}
            className={cn("flex flex-col gap-sm p-lg", onRowClick && "cursor-pointer active:bg-surface-container-low")}
          >
            {columns.map((col) => (
              <div key={col.key} className="flex items-center justify-between gap-md text-body-sm">
                {!col.hideLabelOnMobile && (
                  <span className="text-label-sm text-on-surface-variant">{col.header}</span>
                )}
                <span className={cn(col.hideLabelOnMobile && "w-full", col.className)}>
                  {col.render(row)}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
