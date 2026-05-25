import { useState } from 'react'

function TodoForm({ addTodo }) {
  const [task, setTask] = useState('')

  const handleSubmit = () => {
    addTodo(task)
    setTask('')
  }

  return (
    <div className="form">
      <input
        type="text"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Add
      </button>
    </div>
  )
}

export default TodoForm