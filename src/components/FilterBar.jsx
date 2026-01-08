function FilterBar({ filter, setFilter }) {
  return (
    <div className="filter-bar">
      <button onClick={() => setFilter("ALL")}>All</button>
      <button onClick={() => setFilter("ACTIVE")}>Active</button>
      <button onClick={() => setFilter("CLOSED")}>Closed</button>
    </div>
  );
}

export default FilterBar;
