import { useMemo, useState } from 'react';

// Distinct values of `key`, in the order they appear. Used as filter options.
export const getOptions = (items, key) => [...new Set(items.map((item) => item[key]).filter(Boolean))];

// Matches the text against item[searchKey], and every chosen filter exactly.
export const filterItems = (items, { search = '', searchKey, filters = {} }) => {
  const text = search.trim().toLowerCase();
  const active = Object.entries(filters).filter(([, value]) => value);
  return items.filter(
    (item) =>
      (!text || String(item[searchKey]).toLowerCase().includes(text)) &&
      active.every(([key, value]) => item[key] === value)
  );
};

export function useItemFilters(items, searchKey) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const results = useMemo(
    () => filterItems(items, { search, searchKey, filters }),
    [items, search, searchKey, filters]
  );

  return {
    search,
    setSearch,
    filters,
    setFilter: (key, value) => setFilters((current) => ({ ...current, [key]: value })),
    clearFilters: () => setFilters({}),
    results,
  };
}
