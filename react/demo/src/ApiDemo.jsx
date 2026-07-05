import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function ApiDemo() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [degree, setDegree] = useState("");
  const [age, setAge] = useState("");

  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/api/students";

  // Retrieve Students
  const getStudents = async () => {
    const res = await axios.get(API);
    setStudents(res.data);
  };

  useEffect(() => {
    getStudents();
  }, []);

  // Add or Update Student
  const saveStudent = async () => {

    if (editId) {

      await axios.put(`${API}/${editId}`, {
        name,
        degree,
        age,
      });

      setEditId(null);

    } else {

      await axios.post(API, {
        name,
        degree,
        age,
      });

    }

    setName("");
    setDegree("");
    setAge("");

    getStudents();
  };

  // Delete Student
  const deleteStudent = async (id) => {

    await axios.delete(`${API}/${id}`);

    getStudents();

  };

  // Edit Student
  const editStudent = (student) => {

    setName(student.name);
    setDegree(student.degree);
    setAge(student.age);

    setEditId(student._id);

  };

  return (

    <div className="container">

      <h1>Student Management System</h1>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Degree"
        value={degree}
        onChange={(e) => setDegree(e.target.value)}
      />

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <button onClick={saveStudent}>
        {editId ? "Update Student" : "Add Student"}
      </button>

      <hr />

      <table>

        <thead>

          <tr>

            <th>Name</th>

            <th>Degree</th>

            <th>Age</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {students.map((student) => (

            <tr key={student._id}>

              <td>{student.name}</td>

              <td>{student.degree}</td>

              <td>{student.age}</td>

              <td>

                <button
                  className="edit"
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() => deleteStudent(student._id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default ApiDemo;