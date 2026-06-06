import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap-icons/font/bootstrap-icons.css";
import { useEffect, useState } from "react";
import AddButton from "./components/AddButton";
import TaskForm from "./components/TaskForm";
import TaskTable from "./components/TaskTable";

function App() {
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    const data = JSON.parse(
        localStorage.getItem("students")
    );

    if (data) {
      setStudents(data);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
  }, [students]);

  const handleAdd = () => {
    setEditingStudent(null);
    setShowForm(true);
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (
        window.confirm(
            "Bạn có chắc muốn xóa sinh viên này?"
        )
    ) {
      const newStudents = students.filter(
          (student) => student.id !== id
      );

      setStudents(newStudents);
    }
  };

  const handleSave = (student) => {
    if (editingStudent) {
      const newStudents = students.map((item) =>
          item.id === student.id
              ? student
              : item
      );

      setStudents(newStudents);
    } else {
      const exist = students.find(
          (item) => item.id === student.id
      );

      if (exist) {
        alert("Mã sinh viên đã tồn tại");
        return;
      }

      setStudents([
        ...students,
        student
      ]);
    }

    setShowForm(false);
    setEditingStudent(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  return (
      <div className="container mt-4">
        <div className="header d-flex justify-content-between align-items-center">
          <h2 className="mb-4">
            Task List
          </h2>
          <AddButton onAdd={handleAdd}/>
        </div>

        {showForm && (
            <TaskForm
                student={editingStudent}
                onSave={handleSave}
                onCancel={handleCancel}
            />
        )}

        <TaskTable
            students={students}
            onEdit={handleEdit}
            onDelete={handleDelete}
        />
      </div>
  );
}

export default App;
