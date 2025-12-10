
// export default DeveloperList;
const DeveloperList = ({ developers = [], filters = {} }) => {
  // Prevent undefined items from breaking the app
  const safeDevelopers = developers.filter(d => d && d.name);

  const filtered = safeDevelopers.filter((d) => {
    const roleMatch = filters.role
      ? d.role?.toLowerCase().includes(filters.role)
      : true;

    const techMatch = filters.tech
      ? d.tech?.toLowerCase().includes(filters.tech)
      : true;

    return roleMatch && techMatch;
  });

  return (
    <div>
      <h5 className="fw-bold mb-3">Developers</h5>

      {filtered.length === 0 && (
        <p className="text-muted">No developers found...</p>
      )}

      {filtered.map((dev, index) => (
        <div key={dev.id || index} className="card p-3 mb-2 shadow-sm">
          <h6 className="fw-bold">{dev.name}</h6>

          <p><strong>Role:</strong> {dev.role}</p>
          <p><strong>Tech Stack:</strong> {dev.tech}</p>
          <p><strong>Experience:</strong> {dev.experience} years</p>
        </div>
      ))}
    </div>
  );
};

export default DeveloperList;
