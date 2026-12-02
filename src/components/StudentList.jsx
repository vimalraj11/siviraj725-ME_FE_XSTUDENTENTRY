export default function StudentList({ students, onRemove }) {
  if (!students.length) return <p className="empty card">No students added yet.</p>

  return (
    <ul className="student-list">
      {students.map((s) => (
        <li key={s.id} className="student card">
          <div className="student-info">
            <span className="student-name">{s.name}</span>
            <span className="muted">
              Age: {s.age} | Class {s.grade}
            </span>
          </div>
          <button type="button" className="btn btn-ghost" onClick={() => onRemove(s.id)}>
            Remove
          </button>
        </li>
      ))}
    </ul>
  )
}
