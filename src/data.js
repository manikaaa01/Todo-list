let todos = [
  { id: 1, text: "DSA Practice", done: false },
  { id: 2, text: "Fullstcack Training", done: false },
];


export function getTodos() {
  return [...todos]; 
}

export function addTodo(newTodo) {
  todos.push(newTodo);
}

export function deleteTodo(id) {
  todos = todos.filter(function(todo) {
    return todo.id !== id;
  });
}
