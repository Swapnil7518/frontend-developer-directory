import { useEffect, useState } from "react";
import DeveloperForm from "./components/DeveloperForm";
import DeveloperList from "./components/DeveloperList";

function App() {
  const [developers, setDevelopers] = useState([]);
  const [search, setSearch] = useState("");

  // Load developers
  useEffect(() => {
    fetch("http://localhost:5000/developers")
      .then(res => res.json())
      .then(data => setDevelopers(data))
      .catch(() => console.log("Error fetching developers"));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Developer Directory</h1>

      <DeveloperForm setDevelopers={setDevelopers} />

      <input
        type="text"
        placeholder="Search by role or tech..."
        className="w-full p-2 border rounded mb-4"
        onChange={(e) => setSearch(e.target.value)}
      />

      <DeveloperList developers={developers} search={search} />
    </div>
  );
}

export default App;
