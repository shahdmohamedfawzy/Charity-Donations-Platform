import React from 'react';
import FilterPanel from '../filter-panel/filter-panel.component';
import { useItemFilters } from '../filter-panel/use-item-filters';
import BrowseLayout from '../browse-layout/browse-layout.component';
import RequestGrid from '../request-grid/request-grid.component';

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
