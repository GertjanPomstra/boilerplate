import { AlertCircle } from "lucide-react";

type QueryErrorMessageProps = {
  error: Error | null | undefined;
  className?: string;
};

/**
 * Displays an inline error message for failed useQuery calls.
 * Renders nothing when error is null/undefined.
 */
export const QueryErrorMessage = ({ error, className }: QueryErrorMessageProps) => {
  if (!error) return null;

  return (
    <div
      className={`flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive ${className ?? ""}`}
      role="alert"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{error.message || "An unexpected error occurred."}</span>
    </div>
  );
};
