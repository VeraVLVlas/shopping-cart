export default function FilterCafes({ filterOptions, typeFilter, setTypeFilter }) {
  return (
    <div className="controls">
      <select
        name="subway"
        id="subway"
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
      >
        <option value="All">Все</option>
        {filterOptions.map((option) => (
          <option key={option.code} value={option.code}>
            {option.name}
          </option>
        ))}
      </select>
    </div>
  )
}
