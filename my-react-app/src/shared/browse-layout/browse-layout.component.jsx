import React from 'react';
import SearchIcon from '@mui/icons-material/Search';
import './browse-layout.component.css';

// A search bar, an optional filter sidebar, and the results.
export default function BrowseLayout({ search, onSearch, placeholder, sidebar, children }) {
  return (
    <div className="browse">
      <div className="browse-search">
        <SearchIcon className="browse-search-icon" />
        <input
          type="text"
          aria-label={placeholder}
          placeholder={placeholder}
          value={search}
          onChange={(event) => onSearch(event.target.value)}
        />
      </div>
      <div className="browse-body">
        {sidebar && <div className="browse-sidebar">{sidebar}</div>}
        <div className="browse-results">{children}</div>
      </div>
    </div>
  );
}
