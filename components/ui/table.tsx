import * as React from "react";

export function Table({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <table
      className={`min-w-full divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800 rounded-lg shadow ${className}`}
    >
      {children}
    </table>
  );
}

export function TableHead({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <thead className={`bg-gray-50 dark:bg-gray-900 ${className}`}>
      {children}
    </thead>
  );
}

export function TableRow({
  children,
  onClick,
  onDoubleClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  onDoubleClick?: () => void;
  className?: string;
}) {
  return (
    <tr
      onClick={() => onClick && onClick()}
      onDoubleClick={() => onDoubleClick && onDoubleClick()}
      onSubmit={() => onClick && onClick()}
      onKeyDown={(e) => e.key === "Enter" && onClick && onClick()}
      className={`border-b border-gray-200 dark:border-gray-700 ${className}`}
    >
      {children}
    </tr>
  );
}

export function TableHeaderCell({
  children,
  className = "",
  colSpan,
}: {
  children: React.ReactNode;
  className?: string;
  colSpan?: number;
}) {
  return (
    <th
      colSpan={colSpan}
      className={`h-10 text-left px-4 text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider ${className}`}
    >
      {children}
    </th>
  );
}

export function TableBody({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <tbody className={`bg-white dark:bg-gray-800 ${className}`}>
      {children}
    </tbody>
  );
}

export function TableCell({
  children,
  className = "",
  colSpan,
  onClick,
  onDoubleClick,
}: {
  children: React.ReactNode;
  className?: string;
  colSpan?: number;
  onClick?: () => void;
  onDoubleClick?: () => void;
}) {
  return (
    <td
      className={`px-4 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-200 ${className}`}
      colSpan={colSpan}
      onClick={() => onClick && onClick()}
      onDoubleClick={() => onDoubleClick && onDoubleClick()}
    >
      {children}
    </td>
  );
}
