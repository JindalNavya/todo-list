function TodoItem({
  todo,
  deleteTodo,
  toggleComplete
}) {
  return (
    <div className="todo-item">
      <div className="left-section">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
        />

        <p
          className={
            todo.completed ? 'completed' : ''
          }
        >
          {todo.text}
        </p>
      </div>

      <button
        className="delete-btn"
        onClick={() => deleteTodo(todo.id)}
      >
        Delete
      </button>
    </div>
  )
}

export default TodoItem