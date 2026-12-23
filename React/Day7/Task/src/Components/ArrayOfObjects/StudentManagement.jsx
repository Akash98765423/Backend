
import React, { useState } from "react";

function StudentManagement() {
  const [students, setStudents] = useState([
    { id: 1, name: "Bala", marks: 80 },
    { id: 2, name: "Arun", marks: 65 },
    { id: 3, name: "Priya", marks: 90 }
  ]);

  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  // Add student
  const addStudent = () => {
    if (!name.trim() || marks === "") return;

    const newStudent = {
      id: Date.now(),
      name: name,
      marks: Number(marks)
    };

    setStudents([...students, newStudent]);

    setName("");
    setMarks("");
  };

  // Update student
  const updateStudent = (id) => {
    const newName = prompt("Enter new name");
    const newMarks = prompt("Enter new marks");

    if (!newName || newMarks === null || newMarks.trim() === "") return;

    setStudents(students.map(student =>
      student.id === id
        ? {
            ...student,
            name: newName,
            marks: Math.min(100, Math.max(0, Number(newMarks)))
          }
        : student
    ));
  };

  // Delete student
  const deleteStudent = (id) => {
    setStudents(students.filter(student =>
      student.id !== id
    ));
  };

  // Increase marks by 5
  const increaseMarks = () => {
    setStudents(students.map(student => ({
      ...student,
      marks: Math.min(100, student.marks + 5)
    })));
  };

  // Students above 75
  const topStudents = students.filter(student =>
    student.marks > 75
  );

  return (
    <div>
      <h2>Student Management</h2>

      <input
        placeholder="Student Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Marks"
        value={marks}
        onChange={e => setMarks(e.target.value)}
      />

      <button onClick={addStudent}>Add Student</button>

      <button onClick={increaseMarks}>
        Increase All Marks (+5)
      </button>

      <h3>Total Students: {students.length}</h3>

      {students.map(student => (
        <div key={student.id}>
          <p>
            ID: {student.id} |
            Name: {student.name} |
            Marks: {student.marks}
          </p>

          <button onClick={() => updateStudent(student.id)}>
            Update
          </button>

          <button onClick={() => deleteStudent(student.id)}>
            Delete
          </button>
        </div>
      ))}

      <h3>Students Scored Above 75</h3>

      {topStudents.map(student => (
        <p key={student.id}>
          {student.name} - {student.marks}
        </p>
      ))}
    </div>
  );
}

export default StudentManagement;
