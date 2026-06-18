import React from "react";

const FilterBar = ({ setFilter }) => {
  return (
    <div className="filter-bar">

      <select onChange={(e) => setFilter(prev => ({...prev, year: e.target.value}))}>
        <option value="">Year</option>
        <option>2023</option>
        <option>2024</option>
      </select>

      <select onChange={(e) => setFilter(prev => ({...prev, department: e.target.value}))}>
        <option value="">Department</option>
        <option>BCA</option>
        <option>MCA</option>
        <option>MBA</option>
      </select>

      <select onChange={(e) => setFilter(prev => ({...prev, category: e.target.value}))}>
        <option value="">Category</option>
        <option>Events</option>
        <option>Sports</option>
        <option>Trips</option>
      </select>

    </div>
  );
};

export default FilterBar;