import React, { useState } from "react";

const DeveloperForm = ({ addDeveloper }) => {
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

    if (!form.name || !form.role || !form.tech || !form.experience) {
      alert("All fields are required!");
      return;
    }

    addDeveloper(form);

    setForm({
      name: "",
      role: "",
      tech: "",
      experience: ""
    });
  };

  return (
    <div className="card p-3 shadow-sm">
      <h5 className="fw-bold mb-3">Add Developer</h5>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Developer Name"
          className="form-control mb-2"
          value={form.name}
          onChange={handleChange}
        />

        <select
          name="role"
          className="form-select mb-2"
          value={form.role}
          onChange={handleChange}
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
          className="form-control mb-2"
          value={form.tech}
          onChange={handleChange}
        />

        <input
          type="number"
          name="experience"
          placeholder="Experience (years)"
          className="form-control mb-3"
          value={form.experience}
          onChange={handleChange}
        />

        <button className="btn btn-primary w-100">Add Developer</button>
      </form>
    </div>
  );
};

export default DeveloperForm;
