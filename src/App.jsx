import { useState } from 'react';

const App = () => {
  const [students, setStudents] = useState([
    { id: 1, name: 'John Doe', subject: 'Mathematics' },
    { id: 2, name: 'Jane Smith', subject: 'Science' },
  ]);
  const [newStudent, setNewStudent] = useState({ name: '', subject: '' });
  const [editingStudent, setEditingStudent] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (editingStudent) {
      setEditingStudent({ ...editingStudent, [name]: value });
    } else {
      setNewStudent({ ...newStudent, [name]: value });
    }
  };

  const addStudent = () => {
    if (!newStudent.name || !newStudent.subject) return;
    setStudents([
      ...students,
      { ...newStudent, id: students.length + 1 },
    ]);
    setNewStudent({ name: '', subject: '' });
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const editStudent = (student) => {
    setEditingStudent({ ...student });
  };

  const updateStudent = () => {
    if (!editingStudent.name || !editingStudent.subject) return;
    setStudents(
      students.map((student) =>
        student.id === editingStudent.id ? editingStudent : student
      )
    );
    setEditingStudent(null);
  };

  return (
    <div>
      <h1>Student Management System</h1>
      <div>
        <h2>{editingStudent ? 'Edit Student' : 'Add Student'}</h2>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={editingStudent ? editingStudent.name : newStudent.name}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={editingStudent ? editingStudent.subject : newStudent.subject}
          onChange={handleInputChange}
        />
        {editingStudent ? (
          <button onClick={updateStudent}>Update Student</button>
        ) : (
          <button onClick={addStudent}>Add Student</button>
        )}
      </div>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Subject</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.subject}</td>
              <td>
                <button onClick={() => editStudent(student)}>Edit</button>
                <button onClick={() => deleteStudent(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
