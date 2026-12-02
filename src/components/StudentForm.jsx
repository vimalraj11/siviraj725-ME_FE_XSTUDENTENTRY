import { useState } from 'react'

const GRADES = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12']

export default function StudentForm({ onAdd }) {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [grade, setGrade] = useState('')
  const [error, setError] = useState('')

  const clearForm = () => {
    setName('')
    setAge('')
    setGrade('')
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !age || !grade) {
      setError('Please fill in all fields.')
      return
    }
    onAdd({ id: Date.now(), name: name.trim(), age, grade })
    clearForm()
  }

  return (
    <form className="form card" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>Name</span>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label className="field">
        <span>Age</span>
        <input
          type="number"
          name="age"
          min="1"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </label>

      <label className="field">
        <span>Grade</span>
        <select name="grade" value={grade} onChange={(e) => setGrade(e.target.value)}>
          <option value="">Select grade</option>
          {GRADES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </label>

      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Add Student
        </button>
        <button type="button" className="btn btn-outline" onClick={clearForm}>
          Clear
        </button>
      </div>
    </form>
  )
}
