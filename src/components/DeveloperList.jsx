function DeveloperList({ developers, search }) {
  const filtered = developers.filter(dev =>
    dev.role.toLowerCase().includes(search.toLowerCase()) ||
    dev.tech.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {filtered.map((dev, index) => (
        <div key={index} className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-bold">{dev.name}</h2>
          <p><strong>Role:</strong> {dev.role}</p>
          <p><strong>Tech:</strong> {dev.tech}</p>
          <p><strong>Experience:</strong> {dev.experience} years</p>
        </div>
      ))}
    </div>
  );
}

export default DeveloperList;
