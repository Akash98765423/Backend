
import React, { useState } from "react";

function EmployeeManagement() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Arun", salary: 25000 },
    { id: 2, name: "Kumar", salary: 30000 },
    { id: 3, name: "Priya", salary: 35000 }
  ]);

  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");

  // Add employee
  const addEmployee = () => {
    if (!name.trim() || salary === "") return;

    const newEmployee = {
      id: Date.now(),
      name: name,
      salary: Number(salary)
    };

    setEmployees([...employees, newEmployee]);

    setName("");
    setSalary("");
  };

  // Update employee
  const updateEmployee = (id) => {
    const newName = prompt("Enter employee name");
    const newSalary = prompt("Enter salary");

    if (!newName || newSalary === null || newSalary.trim() === "") return;

    setEmployees(employees.map(emp =>
      emp.id === id
        ? {
            ...emp,
            name: newName,
            salary: Number(newSalary)
          }
        : emp
    ));
  };

  // Delete employee
  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp =>
      emp.id !== id
    ));
  };

  // Increase salary by 10%
  const increaseSalary = () => {
    setEmployees(employees.map(emp => ({
      ...emp,
      salary: emp.salary * 1.10
    })));
  };

  // Add department to everyone
  const addDepartment = () => {
    setEmployees(employees.map(emp => ({
      ...emp,
      department: "IT"
    })));
  };

  // Total salary expenditure
  const totalSalary = employees.reduce(
    (total, emp) => total + emp.salary,
    0
  );

  // Delete employees below 30000
  const deleteLowSalary = () => {
    setEmployees(employees.filter(emp =>
      emp.salary >= 30000
    ));
  };

  return (
    <div>
      <h2>Employee Management</h2>

      <input
        placeholder="Employee Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Salary"
        value={salary}
        onChange={e => setSalary(e.target.value)}
      />

      <button onClick={addEmployee}>Add Employee</button>

      <button onClick={increaseSalary}>
        Increase Salary 10%
      </button>

      <button onClick={addDepartment}>
        Add Department
      </button>

      <button onClick={deleteLowSalary}>
        Delete Salary Below 30000
      </button>

      <h3>Total Salary: ₹{totalSalary}</h3>

      {employees.map(emp => (
        <div key={emp.id}>
          <p>
            {emp.name} - ₹{emp.salary} - {emp.department || "No Department"}
          </p>

          <button onClick={() => updateEmployee(emp.id)}>
            Update
          </button>

          <button onClick={() => deleteEmployee(emp.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default EmployeeManagement;
