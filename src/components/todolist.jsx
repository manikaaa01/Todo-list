
import TodoItem from "./todoitem";

function TodoList({ todos, onDelete }) {
  return (
    <ul>
      {todos.map(function(todo) {
        return (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={onDelete}/>
        );
      }
    
    )
      }
    </ul>
  );
}

export default TodoList;
