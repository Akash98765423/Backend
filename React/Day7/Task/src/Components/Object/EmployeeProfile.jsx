
import React, { useState } from "react";

function EmployeeProfile() {
  const initialEmployee = {
    name: "Arun",
    role: "Developer",
    salary: 25000,
    department: "IT"
  };

  const [employee, setEmployee] = useState(initialEmployee);
  const [formData, setFormData] = useState(initialEmployee);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const saveEmployee = () => {
    const updated = {
      ...formData,
      salary: Number(formData.salary)
    };

    setEmployee(prev => ({
      ...prev,
      ...updated
    }));
  };

  const addExperience = () => {
    setEmployee(prev => ({
      ...prev,
      experience: "2 Years"
    }));
  };

  const deleteDepartment = () => {
    const { department, ...updated } = employee;
    setEmployee(updated);

    const { department: removed, ...remaining } = formData;
    setFormData(remaining);
  };

  const resetEmployee = () => {
    setEmployee(initialEmployee);
    setFormData(initialEmployee);
  };

  return (
    <div>
      <h2>Employee Profile Editor</h2>

      {Object.keys(formData).map(key => (
        <div key={key}>
          <label>{key}</label>
          <input
            name={key}
            value={formData[key]}
            onChange={handleChange}
          />
        </div>
      ))}

      <button onClick={saveEmployee}>Save</button>
      <button onClick={addExperience}>Add Experience</button>
      <button onClick={deleteDepartment}>Delete Department</button>
      <button onClick={resetEmployee}>Reset</button>

      <h3>Updated Employee</h3>
      <pre>{JSON.stringify(employee, null, 2)}</pre>
    </div>
  );
}

export default EmployeeProfile;
