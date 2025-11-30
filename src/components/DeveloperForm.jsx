import { useState } from "react";

function DeveloperForm({ setDevelopers }) {
  const [form, setForm] = useState({
    name: "",
    role: "",
    tech: "",
    experience: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:5000/developers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(data => {
        setDevelopers((prev) => [...prev, data]);
        alert("Developer added successfully!");
      })
      .catch(() => alert("Error saving developer"));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow-md mb-6"
    >
      <input
        type="text"
        name="name"
        placeholder="Name"
        className="w-full p-2 border rounded mb-3"
        onChange={handleChange}
        required
      />

      <select
        name="role"
        className="w-full p-2 border rounded mb-3"
        onChange={handleChange}
        required
      >
        <option value="">Select Role</option>
        <option value="Frontend">Frontend</option>
        <option value="Backend">Backend</option>
        <option value="Full-Stack">Full-Stack</option>
      </select>

      <input
        type="text"
        name="tech"
        placeholder="Tech Stack (comma separated)"
        className="w-full p-2 border rounded mb-3"
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="experience"
        placeholder="Experience (years)"
        className="w-full p-2 border rounded mb-3"
        onChange={handleChange}
        required
      />

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Developer
      </button>
    </form>
  );
}

export default DeveloperForm;
