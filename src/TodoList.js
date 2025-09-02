import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, removeTodo, toggleTodo, editTodo, setFilter } from './actions';
import TodoItem from './TodoItem';

const TodoList = () => {
  const [inputValue, setInputValue] = useState('');
  const { todos, filter } = useSelector((state) => state.todosState);
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      dispatch(addTodo(inputValue));
      setInputValue('');
    }
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'COMPLETED') return todo.completed;
    if (filter === 'INCOMPLETE') return !todo.completed;
    return true;
  });

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Add a new task"
      />
      <button onClick={handleAddTodo}>Add Task</button>

      <div>
        <button onClick={() => dispatch(setFilter('ALL'))}>All</button>
        <button onClick={() => dispatch(setFilter('COMPLETED'))}>Completed</button>
        <button onClick={() => dispatch(setFilter('INCOMPLETE'))}>Incomplete</button>
      </div>

      <ul>
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onRemove={() => dispatch(removeTodo(todo.id))}
            onToggle={() => dispatch(toggleTodo(todo.id))}
            onEdit={(newText) => dispatch(editTodo(todo.id, newText))}
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
