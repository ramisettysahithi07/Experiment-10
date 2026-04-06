import { useState } from "react";
import "./StudentManager.css";

const initialStudents = [
  { id: 1, name: "Alice", course: "Computer Science" },
  { id: 2, name: "Bob", course: "Mathematics" },
  { id: 3, name: "Charlie", course: "Physics" },
  { id: 4, name: "Diana", course: "Chemistry" },
  { id: 5, name: "Ethan", course: "Data Science" },
];

function StudentManager() {
  const [students, setStudents] = useState(initialStudents);
  const [newStudent, setNewStudent] = useState({ id: "", name: "", course: "" });

  function handleChange(e) {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  }

  function handleAdd() {
    if (!newStudent.id || !newStudent.name || !newStudent.course) return;
    setStudents([...students, { ...newStudent, id: Number(newStudent.id) }]);
    setNewStudent({ id: "", name: "", course: "" });
  }

  function handleDelete(id) {
    setStudents(students.filter((s) => s.id !== id));
  }

  return (
    <div className="container">
      <h2>Student Manager</h2>

      <div className="form">
        <input
          type="number"
          name="id"
          placeholder="Student ID"
          value={newStudent.id}
          onChange={handleChange}
        />
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newStudent.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={newStudent.course}
          onChange={handleChange}
        />
        <button className="btn-add" onClick={handleAdd}>Add Student</button>
      </div>

      {students.length === 0 ? (
        <p className="empty-msg">No students available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td>
                  <button className="btn-delete" onClick={() => handleDelete(s.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentManager;
