import React, { useState } from "react";
import "./PoliciesPage.css";

export default function PoliciesPage() {
  const [policies, setPolicies] = useState([
    { name: "Password Policy", description: "Minimum 12 chars, complexity enforced." },
    { name: "Access Control Policy", description: "Role-based access and MFA." },
  ]);

  const [form, setForm] = useState({ name: "", description: "" });
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const addPolicy = () => {
    if (!form.name || !form.description) return;
    setPolicies([...policies, form]);
    setForm({ name: "", description: "" });
  };

  const deletePolicy = (index) => {
    setPolicies(policies.filter((_, i) => i !== index));
  };

  const editPolicy = (index) => {
    setEditIndex(index);
    setForm(policies[index]);
  };

  const saveEdit = () => {
    const updated = [...policies];
    updated[editIndex] = form;
    setPolicies(updated);
    setEditIndex(null);
    setForm({ name: "", description: "" });
  };

  return (
    <div className="policies">
      <h2>Cyber Security Policies</h2>

      <div className="policy-form">
        <input
          type="text"
          name="name"
          placeholder="Policy Name"
          value={form.name}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Policy Description"
          value={form.description}
          onChange={handleChange}
        ></textarea>
        {editIndex !== null ? (
          <button onClick={saveEdit}>Save</button>
        ) : (
          <button onClick={addPolicy}>Add Policy</button>
        )}
      </div>

      <ul className="policy-list">
        {policies.map((policy, index) => (
          <li key={index}>
            <h4>{policy.name}</h4>
            <p>{policy.description}</p>
            <button onClick={() => editPolicy(index)}>Edit</button>
            <button onClick={() => deletePolicy(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
