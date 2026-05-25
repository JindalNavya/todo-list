import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (task) => {
    if (task.trim() === '') return

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false
    }

    setTodos([...todos, newTodo])
  }

  const deleteTodo = (id) => {
    const updatedTodos = todos.filter(
      (todo) => todo.id !== id
    )

    setTodos(updatedTodos)
  }

  const toggleComplete = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id
        ? {
            ...todo,
            completed: !todo.completed
          }
        : todo
    )

    setTodos(updatedTodos)
  }

  const clearCompleted = () => {
    const activeTodos = todos.filter(
      (todo) => !todo.completed
    )

    setTodos(activeTodos)
  }

  return (
    <div className="app">
      <div className="todo-container">
        <h1>✨ My Todo List</h1>

        <TodoForm addTodo={addTodo} />

        <div className="stats">
          <p>Total Tasks: {todos.length}</p>
          <p>
            Completed:{' '}
            {
              todos.filter((todo) => todo.completed)
                .length
            }
          </p>
        </div>

        <div className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              deleteTodo={deleteTodo}
              toggleComplete={toggleComplete}
            />
          ))}
        </div>

        {todos.length > 0 && (
          <button
            className="clear-btn"
            onClick={clearCompleted}
          >
            Clear Completed
          </button>
        )}
      </div>
    </div>
  )
}

export default App