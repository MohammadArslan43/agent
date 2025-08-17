import React, { useState } from "react";
import "./Threats.css";

function Threats() {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    dob: "",
    phone: "",
    group: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const addEntry = () => {
    const { name, email, dob, phone, group } = form;
    if (!name || !email || !dob || !phone || !group) return;

    setEntries([...entries, form]);
    setForm({ name: "", email: "", dob: "", phone: "", group: "" });
  };

  const deleteEntry = (index) => {
    const updated = entries.filter((_, i) => i !== index);
    setEntries(updated);
  };

  const editEntry = (index) => {
    setEditIndex(index);
    setForm(entries[index]);
  };

  const saveEdit = () => {
    const updated = [...entries];
    updated[editIndex] = form;
    setEntries(updated);
    setEditIndex(null);
    setForm({ name: "", email: "", dob: "", phone: "", group: "" });
  };

  // Group entries by group name
  const groupedEntries = entries.reduce((groups, entry) => {
    if (!groups[entry.group]) {
      groups[entry.group] = [];
    }
    groups[entry.group].push(entry);
    return groups;
  }, {});

  return (
    <div className="threats">
      <h2>User Entry Form</h2>
      <div className="input-group">
        <input
          type="text"
          name="name"
          value={form.name}
          placeholder="Name"
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          value={form.email}
          placeholder="Email"
          onChange={handleChange}
        />
        <input
          type="date"
          name="dob"
          value={form.dob}
          onChange={handleChange}
        />
        <input
          type="tel"
          name="phone"
          value={form.phone}
          placeholder="Phone Number"
          onChange={handleChange}
        />
        <select name="group" value={form.group} onChange={handleChange}>
          <option value="">Select Group</option>
          <option value="AWS">AWS</option>
          <option value="Azure">Azure</option>
          <option value="GCP">GCP</option>
          <option value="On-Prem">On-Prem</option>
        </select>
        {editIndex !== null ? (
          <button onClick={saveEdit}>Save</button>
        ) : (
          <button onClick={addEntry}>Add</button>
        )}
      </div>

      {/* Main Table */}
      <h3>All Entries</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>DOB</th><th>Phone</th><th>Group</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => (
            <tr key={index}>
              <td>{entry.name}</td>
              <td>{entry.email}</td>
              <td>{entry.dob}</td>
              <td>{entry.phone}</td>
              <td>{entry.group}</td>
              <td>
                <button className="fan" onClick={() => editEntry(index)}>Edit</button>
                <button onClick={() => deleteEntry(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Group-wise Tables */}
      <h3>Group Wise Entries</h3>
      {Object.keys(groupedEntries).map((group) => (
        <div key={group} className="group-table">
          <h4>{group} Users</h4>
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Email</th><th>DOB</th><th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {groupedEntries[group].map((entry, idx) => (
                <tr key={idx}>
                  <td>{entry.name}</td>
                  <td>{entry.email}</td>
                  <td>{entry.dob}</td>
                  <td>{entry.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default Threats;
