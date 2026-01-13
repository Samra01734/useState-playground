// UseStatePlayground.jsx
import React, { useState, useEffect } from "react";

function UseStatePlayground() {
  const [taskIndex, setTaskIndex] = useState(0);

  // -------------------- COMMON STATES FOR TASKS --------------------
  const [count, setCount] = useState(0); // Counter
  const [form, setForm] = useState({ name: "", email: "" }); // Form Object
  const [liked, setLiked] = useState(false); // Like Button
  const [cart, setCart] = useState([]); // Shopping Cart
  const [item, setItem] = useState("");
  const [color, setColor] = useState("white"); // Color Picker
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [darkMode, setDarkMode] = useState(false); // Dark Mode Todo

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // -------------------- TASK RENDERING --------------------
  const renderTask = () => {
    switch (taskIndex) {
      // -------------------- 0. Basic Counter --------------------
      case 0:
        return (
          <div style={{ textAlign: "center" }}>
            <h1>Counter: {count}</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
          </div>
        );

      // -------------------- 1. Counter Reset at 10 --------------------
      case 1:
        return (
          <div style={{ textAlign: "center" }}>
            <h1>Counter with Reset at 10: {count}</h1>
            <button
              onClick={() => setCount(count >= 10 ? 0 : count + 1)}
            >
              Increment
            </button>
          </div>
        );

      // -------------------- 2. Form Object --------------------
      case 2:
        return (
          <div style={{ textAlign: "center" }}>
            <h1>Form (Name + Email)</h1>
            <input
              name="name"
              value={form.name}
              placeholder="Name"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              name="email"
              value={form.email}
              placeholder="Email"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <p>Name: {form.name}</p>
            <p>Email: {form.email}</p>
          </div>
        );

      // -------------------- 3. Like Button --------------------
      case 3:
        return (
          <div style={{ textAlign: "center" }}>
            <button onClick={() => setLiked(!liked)}>
              {liked ? "Liked ❤️" : "Not Liked 🤍"}
            </button>
          </div>
        );

      // -------------------- 4. Shopping Cart --------------------
      case 4:
        return (
          <div style={{ textAlign: "center" }}>
            <h1>Shopping Cart</h1>
            <input
              placeholder="Add item..."
              value={item}
              onChange={(e) => setItem(e.target.value)}
            />
            <button
              onClick={() => {
                if (item.trim()) {
                  setCart([...cart, item]);
                  setItem("");
                }
              }}
            >
              Add
            </button>
            <ul>
              {cart.map((c, i) => (
                <li key={i}>
                  {c}{" "}
                  <button onClick={() => setCart(cart.filter((_, index) => index !== i))}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );

      // -------------------- 5. Color Picker --------------------
      case 5:
        return (
          <div
            style={{
              height: "100vh",
              backgroundColor: color,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
              transition: "0.3s",
            }}
          >
            <h1>Pick a Color</h1>
            <div>
              <button onClick={() => setColor("red")}>Red</button>
              <button onClick={() => setColor("green")}>Green</button>
              <button onClick={() => setColor("blue")}>Blue</button>
            </div>
          </div>
        );

      // -------------------- 6. Todo List --------------------
      case 6:
        return (
          <div style={{ textAlign: "center" }}>
            <h1>Todo List</h1>
            <input
              placeholder="Add task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <button
              onClick={() => {
                if (task.trim()) {
                  setTodos([...todos, { text: task, completed: false }]);
                  setTask("");
                }
              }}
            >
              Add
            </button>
            <ul>
              {todos.map((todo, i) => (
                <li key={i}>
                  <span
                    onClick={() => {
                      const newTodos = [...todos];
                      newTodos[i].completed = !newTodos[i].completed;
                      setTodos(newTodos);
                    }}
                    style={{ textDecoration: todo.completed ? "line-through" : "none", cursor: "pointer" }}
                  >
                    {todo.text}
                  </span>
                  <button onClick={() => setTodos(todos.filter((_, index) => index !== i))}>
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );

      // -------------------- 7. Dark Mode Todo --------------------
      case 7:
        return (
          <div
            style={{
              height: "100vh",
              backgroundColor: darkMode ? "#333" : "#fff",
              color: darkMode ? "#fff" : "#000",
              padding: "20px",
              transition: "0.3s",
            }}
          >
            <button onClick={() => setDarkMode(!darkMode)}>
              Toggle {darkMode ? "Light" : "Dark"} Mode
            </button>
            <h1>Todo List</h1>
            <input
              placeholder="Add task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <button
              onClick={() => {
                if (task.trim()) {
                  setTodos([...todos, { text: task, completed: false }]);
                  setTask("");
                }
              }}
            >
              Add
            </button>
            <ul>
              {todos.map((todo, i) => (
                <li key={i}>
                  <span
                    onClick={() => {
                      const newTodos = [...todos];
                      newTodos[i].completed = !newTodos[i].completed;
                      setTodos(newTodos);
                    }}
                    style={{ textDecoration: todo.completed ? "line-through" : "none", cursor: "pointer" }}
                  >
                    {todo.text}
                  </span>
                  <button onClick={() => setTodos(todos.filter((_, index) => index !== i))}>
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );

      default:
        return <h1>Task not found</h1>;
    }
  };

  // -------------------- RETURN --------------------
  return (
    <div style={{ padding: "20px" }}>
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <h2>React useState Playground</h2>
        <p>Use buttons below to switch tasks</p>
        {[...Array(8).keys()].map((i) => (
          <button
            key={i}
            onClick={() => setTaskIndex(i)}
            style={{
              margin: "5px",
              padding: "10px",
              backgroundColor: taskIndex === i ? "blue" : "gray",
              color: "white",
            }}
          >
            Task {i}
          </button>
        ))}
      </div>
      <div>{renderTask()}</div>

      {/* -------------------- EXTRA QUESTIONS FOR PRACTICE -------------------- */}
      {/* 
        1. Create a counter where user inputs step size.
        2. Build a login form with username and password using object state.
        3. Create an accordion component where clicking a title expands/collapses content.
        4. Make a modal popup that opens/closes using boolean state.
        5. Todo search filter: add input that filters todos live.
        6. Color picker with hex input field.
        7. Multi-step form with state keeping track of each step's values.
      */}
    </div>
  );
}

export default UseStatePlayground;
