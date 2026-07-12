import { useState, useEffect } from "react"
import axios from "axios"
import { type TodoList } from "./types"

const API_URL = "http://127.0.0.1:4099/api/todo_list/"

function App() {
  const [todoList, setTodoList] = useState<TodoList[]>([])
  const [newTask, setNewTask] = useState("")
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingText, setEditingText] = useState("")

  useEffect(() => {
    fetchTodoList()
  }, [])

  async function fetchTodoList() {
    try {
      const response = await axios.get<TodoList[]>(API_URL)
      setTodoList(response.data)
    } 
    catch (error) {
      console.error("Помилка завантаження:", error)
    }
  }

  async function addTask(event: React.FormEvent) {
    event.preventDefault()
    if (!newTask.trim()) {
      return
    }

    try {
      const response = await axios.post<TodoList>(API_URL, { task: newTask })
      setTodoList([response.data, ...todoList])
      setNewTask("")
    } 
    catch (error) {
      console.error("Помилка додавання:", error)
    }
  }

  async function deleteTask(id: number) {
    try {
      await axios.delete(`${API_URL}${id}/`)
      setTodoList(todoList.filter(todoList => todoList.id !== id))
    } 
    catch (error) {
      console.error("Помилка видалення:", error)
    }
  }

  async function toggleTask(id: number, currentStatus: boolean) {
    try {
      const response = await axios.patch<TodoList>(`${API_URL}${id}/`, { completed: !currentStatus })
      setTodoList(todoList.map(todoList => todoList.id === id ? response.data : todoList))
    } 
    catch (error) {
      console.error("Помилка оновлення:", error)
    }
  }

  function startEditing(id: number, currentTask: string) {
    setEditingId(id);
    setEditingText(currentTask);
  }

  async function saveTask(id: number) {
    if (!editingText.trim()) {
      return
    }

    try {
      const response = await axios.patch<TodoList>(`${API_URL}${id}/`, { task: editingText.trim() })
      setTodoList(todoList.map(item => item.id === id ? response.data : item))
      setEditingId(null)
      setEditingText("")
    } 
    catch (error) {
      console.error("Помилка збереження тексту:", error);
    }
  }

  return (
    <>
      <div className="container">
        <h1>Todo List</h1>

        <form onSubmit={addTask}>
          <input 
            type="text" 
            value={newTask} 
            onChange={(event) => setNewTask(event.target.value)} 
            placeholder="Нове завдання..."
            style={{ flex: 1, padding: '10px', fontSize: '16px' }}
          />
          <button type="submit">Додати</button>
        </form>

        <ul>
          {todoList.map((todoList, index) => (
            <li key={`${todoList.id}-${index}`}>
              {editingId === todoList.id ? (
                <>
                  <input 
                    type="text" 
                    value={editingText} 
                    onChange={(event) => setEditingText(event.target.value)} 
                    style={{ flex: 1, padding: '5px' }}
                  />
                  <button onClick={() => saveTask(todoList.id)} style={{ color: 'blue' }}>Зберегти</button>
                  <button onClick={() => setEditingId(null)} style={{ color: 'gray' }}>Скасувати</button>
                </>
              ) : (
                <>
                  <span 
                    onClick={() => toggleTask(todoList.id, todoList.completed)} 
                    style={{ textDecoration: todoList.completed ? 'line-through' : 'none', cursor: 'pointer', fontSize: '18px', flex: 1 }}>
                    {todoList.task}
                  </span>
                  <button onClick={() => startEditing(todoList.id, todoList.task)} style={{ color: 'green' }}>Змінити</button>
                  <button onClick={() => deleteTask(todoList.id)} style={{ color: 'red' }}>Видалити</button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App