import React, { useState, useEffect } from "react";
import DeveloperForm from "./components/DeveloperForm";
import DeveloperList from "./components/DeveloperList";
import SearchFilter from "./components/SearchFilter";
import { ToastContainer, toast } from "react-toastify";

function App() {
  const [developers, setDevelopers] = useState([]);
  const [filters, setFilters] = useState({ role: "", tech: "" });

  useEffect(() => {
    fetch("https://backend-developer-directory-1.onrender.com/developers")
      .then((res) => res.json())
      .then((data) => setDevelopers(data))
      .catch(() => toast.error("Failed to load developers!"));
  }, []);

const addDeveloper = async (developer) => {
  console.log("Sending developer:", developer); // <--- debug
  try {
    const res = await fetch("https://backend-developer-directory-1.onrender.com/developers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(developer),
    });

    const data = await res.json();

    if (res.ok) {
      toast.success("Developer Added Successfully!");
      setDevelopers([...developers, data.developer]);
    } else {
      toast.error(data.message || "Server Error: Could not save!");
    }
  } catch (err) {
    console.error(err);
    toast.error("Failed to connect to backend!");
  }
};


  return (
    <div className="container mt-4">
      <ToastContainer position="top-right" />

      <h2 className="text-center mb-4 fw-bold">Developer Directory</h2>

      <div className="row">
        <div className="col-md-4">
          <DeveloperForm addDeveloper={addDeveloper} />
        </div>

        <div className="col-md-8">
          <SearchFilter setFilters={setFilters} />
          <DeveloperList developers={developers} filters={filters} />
        </div>
      </div>
    </div>
  );
}

export default App;
