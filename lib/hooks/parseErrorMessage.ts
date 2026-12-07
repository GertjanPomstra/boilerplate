/**
 * Extracts a human-readable error message from an unknown API response body.
 * Checks the most common field names used across the codebase before falling
 * back to the provided default.
 */
export const parseErrorMessage = (data: unknown, fallback: string): string => {
  if (typeof data === "object" && data !== null) {
    const d = data as Record<string, unknown>;
    if (typeof d.message === "string" && d.message) return d.message;
    if (typeof d.error === "string" && d.error) return d.error;
    if (
      typeof d.data === "object" &&
      d.data !== null &&
      typeof (d.data as Record<string, unknown>).message === "string"
    ) {
      return (d.data as Record<string, unknown>).message as string;
    }
  }
  return fallback;
};
