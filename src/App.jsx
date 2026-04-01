import { useState } from 'react';
import { getTodos, addTodo, deleteTodo } from "data ";
import { useEffect } from 'react';
import { useState } from 'react';
<data value=""></data>
import "./App.css"

function App() {
 
  const [todos, setTodos] = useState([]);

  
  useEffect(function() {
    const data = getTodos();
    setTodos(data);
  }, []);

  function handleAdd(text) {
    const newTodo = {
      id: Date.now(),
      text: text,
      done: false,
    };
    addTodo(newTodo);
    setTodos(getTodos());
  }
  function handleDelete(id) {
    deleteTodo(id);
    setTodos(getTodos());
  }

  return (
    <div>
      <h1>Todo App</h1>

      <AddTodo onAdd={handleAdd} />

      <TodoList todos={todos} onDelete={handleDelete} />
    </div>
  );
}


export default App;



