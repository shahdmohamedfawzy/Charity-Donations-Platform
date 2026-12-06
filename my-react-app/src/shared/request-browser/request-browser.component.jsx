import React from 'react';
import FilterPanel from '../filters/FilterPanel';
import { useItemFilters } from '../filters/useItemFilters';
import BrowseLayout from '../layout/BrowseLayout';
import RequestGrid from './RequestGrid';

// A full page for finding requests. `filterFields` is a list of { key, label }.
export default function RequestBrowser({ items, searchKey, placeholder, filterFields, filterControl }) {
  const { search, setSearch, results, ...filterProps } = useItemFilters(items, searchKey);

  return (
    <BrowseLayout
      search={search}
      onSearch={setSearch}
      placeholder={placeholder}
      sidebar={filterFields && <FilterPanel items={items} fields={filterFields} control={filterControl} {...filterProps} />}
    >
      <RequestGrid items={results} />
    </BrowseLayout>
  );
}
