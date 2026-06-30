import { useEffect, useState } from "react";

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [input, setInput] = useState("");
  const [time, setTime] = useState(new Date());

  // Save todos to Local Storage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Live Clock
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const addTodo = () => {
    if (input.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
      createdAt: new Date().toLocaleString(),
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <div className="container">
      <div className="todo-box">
        <h1>📝 Todo App</h1>

        <div className="clock">
          <h3>{time.toLocaleDateString()}</h3>
          <h2>{time.toLocaleTimeString()}</h2>
        </div>

        <div className="input-box">
          <input
            type="text"
            placeholder="Enter a todo..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button onClick={addTodo}>Add</button>
        </div>

        <ul>
          {todos.length === 0 ? (
            <p className="empty">No Todos Yet.</p>
          ) : (
            todos.map((todo) => (
              <li key={todo.id}>
                <div className="todo-info">
                  <span
                    className={todo.completed ? "completed" : ""}
                    onClick={() => toggleTodo(todo.id)}
                  >
                    {todo.text}
                  </span>

                  <small>{todo.createdAt}</small>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;