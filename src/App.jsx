import { useState, useEffect } from 'react'
import './App.css'

const STORAGE_KEY = 'todo-app:tasks'
const FILTERS = ['all', 'active', 'completed']

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // localStorage may be unavailable (private mode, quota); fail quietly.
  }
}

function newId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    setTasks((prev) => [...prev, { id: newId(), text, done: false }])
    setDraft('')
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.done))
  }

  const visible = tasks.filter((t) => {
    if (filter === 'active') return !t.done
    if (filter === 'completed') return t.done
    return true
  })
  const remaining = tasks.filter((t) => !t.done).length
  const completedCount = tasks.length - remaining

  return (
    <main className="todo">
      <header className="todo__header">
        <h1>Todo List</h1>
        <p className="todo__subtitle">
          {tasks.length === 0
            ? 'Nothing here yet — add your first task below.'
            : `${remaining} active · ${completedCount} done`}
        </p>
      </header>

      <form className="todo__form" onSubmit={addTask}>
        <input
          className="todo__input"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New task"
          autoFocus
        />
        <button type="submit" className="todo__add" disabled={!draft.trim()}>
          Add
        </button>
      </form>

      {visible.length > 0 && (
        <ul className="todo__list">
          {visible.map((task) => (
            <li
              key={task.id}
              className={`todo__item${task.done ? ' todo__item--done' : ''}`}
            >
              <label className="todo__check">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  aria-label={
                    task.done
                      ? `Mark "${task.text}" as active`
                      : `Mark "${task.text}" as done`
                  }
                />
                <span className="todo__text">{task.text}</span>
              </label>
              <button
                type="button"
                className="todo__delete"
                onClick={() => deleteTask(task.id)}
                aria-label={`Delete "${task.text}"`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      {tasks.length > 0 && (
        <footer className="todo__footer">
          <div
            className="todo__filters"
            role="tablist"
            aria-label="Filter tasks"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                className={`todo__filter${
                  filter === f ? ' todo__filter--active' : ''
                }`}
                onClick={() => setFilter(f)}
              >
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          {completedCount > 0 && (
            <button
              type="button"
              className="todo__clear"
              onClick={clearCompleted}
            >
              Clear completed ({completedCount})
            </button>
          )}
        </footer>
      )}
    </main>
  )
}

export default App
