import React from 'react'

export const todoitem = ( todo , onDelete) => {
  return (
    <div>todoitem
      <li>
        
      <span>{todo.text}</span>

      <button onClick={() => onDelete(todo.id)}>
        Delete
      </button>
      </li>
    </div>
  )
}
