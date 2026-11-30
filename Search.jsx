import React from 'react';

export default function Search({ searchTerm, setSearchTerm, selectedCategory, setSelectedCategory }) {
  return (
    <div className="search-section">
      <input 
        type="text" 
        placeholder=" search for product..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      
      <select 
        value={selectedCategory} 
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="filter-select"
      >
        <option value="all categorie">all</option>
        <option value="books">books</option>
        <option value="electronic">electronic</option>
      </select>
    </div>
  );
}
    
