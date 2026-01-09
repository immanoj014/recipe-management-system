const FilterBar = ({ setFilters }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md flex flex-wrap gap-4">
      <select
        className="border p-2 rounded-lg"
        onChange={(e) => setFilters(f => ({ ...f, cuisine: e.target.value }))}
      >
        <option value="">Cuisine</option>
        <option value="Indian">Indian</option>
        <option value="Italian">Italian</option>
      </select>

      <select
        className="border p-2 rounded-lg"
        onChange={(e) => setFilters(f => ({ ...f, mealType: e.target.value }))}
      >
        <option value="">Meal Type</option>
        <option value="Breakfast">Breakfast</option>
        <option value="Dinner">Dinner</option>
      </select>

      <select
        className="border p-2 rounded-lg"
        onChange={(e) => setFilters(f => ({ ...f, diet: e.target.value }))}
      >
        <option value="">Diet</option>
        <option value="vegetarian">Vegetarian</option>
        <option value="vegan">Vegan</option>
      </select>

      <select
        className="border p-2 rounded-lg"
        onChange={(e) => setFilters(f => ({ ...f, time: e.target.value }))}
      >
        <option value="">Time</option>
        <option value="15">15 min</option>
        <option value="30">30 min</option>
      </select>
    </div>
  );
};

export default FilterBar;
