const SearchFilter = ({ setFilters }) => {
  const handleChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value.toLowerCase(),
    }));
  };

  return (
    <div className="card p-3 mb-3 shadow-sm">
      <div className="row">
        <div className="col-md-6 mb-2">
          <select name="role" className="form-select" onChange={handleChange}>
            <option value="">All Roles</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="full-stack">Full-Stack</option>
          </select>
        </div>

        <div className="col-md-6 mb-2">
          <input
            name="tech"
            type="text"
            className="form-control"
            placeholder="Search by tech..."
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
