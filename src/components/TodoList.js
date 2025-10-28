import React from "react";
import TodoItem from "./TodoItem"

export default function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (
    <div className="w-full max-w-md space-y-3">
      {todos.length === 0 ? (
        <p className="text-gray-400 text-center">No todos yet!</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        ))
      )}
    </div>
  );
}
