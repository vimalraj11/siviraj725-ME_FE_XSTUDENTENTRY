import { useState } from 'react'
import StudentForm from './components/StudentForm.jsx'
import StudentList from './components/StudentList.jsx'

export default function App() {
  const [students, setStudents] = useState([])

  const addStudent = (student) => setStudents((prev) => [...prev, student])

  const removeStudent = (id) => setStudents((prev) => prev.filter((s) => s.id !== id))

  return (
    <main className="app">
      <h1 className="title">Student Entry Form</h1>
      <p className="muted subtitle">Add students and review the list below.</p>

      <StudentForm onAdd={addStudent} />

      <section className="list-section">
        <StudentList students={students} onRemove={removeStudent} />
      </section>
    </main>
  )
}
