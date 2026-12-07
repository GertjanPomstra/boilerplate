"use client";

import { useMemo, useState } from "react";

type SearchableField = string | undefined | null;

/** Field values to search per item; skip entries that are null or undefined. */
type SearchableFields = readonly SearchableField[];

type UseSearchFilterOptions<T> = {
  caseInsensitive?: boolean;
  match?: (item: T, query: string) => boolean;
};

const defaultMatch = (
  haystack: string,
  query: string,
  caseInsensitive: boolean
) => {
  if (caseInsensitive) {
    return haystack.toLowerCase().includes(query.toLowerCase());
  }
  return haystack.includes(query);
};

/** Drop null/undefined; keep empty strings. */
const definedSearchParts = (fields: SearchableFields): string[] =>
  fields.filter((part): part is string => part != null);

const matchesSearchText = (
  fields: SearchableFields,
  query: string,
  caseInsensitive: boolean
): boolean =>
  definedSearchParts(fields).some((part) =>
    defaultMatch(part, query, caseInsensitive)
  );

/**
 * Filter a list (or set) by a search query.
 *
 * `getSearchText` returns an array of field values per item. Null and undefined
 * entries are ignored; the row matches if the query appears in **any** remaining
 * string (e.g. email or optional display name).
 *
 * @example
 * useSearchFilter(users, (user) => [user.email, user.displayName])
 */
export const useSearchFilter = <T>(
  items: Iterable<T> | readonly T[],
  getSearchText: (item: T) => SearchableFields,
  options?: UseSearchFilterOptions<T>
) => {
  const [query, setQuery] = useState("");
  const caseInsensitive = options?.caseInsensitive ?? false;

  const itemList = useMemo(() => Array.from(items), [items]);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return itemList;

    const customMatch = options?.match;
    return itemList.filter((item) => {
      if (customMatch) return customMatch(item, trimmed);
      return matchesSearchText(getSearchText(item), trimmed, caseInsensitive);
    });
  }, [itemList, query, caseInsensitive, options?.match, getSearchText]);

  return { query, setQuery, filteredItems };
};
