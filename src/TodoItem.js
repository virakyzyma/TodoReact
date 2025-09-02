import React, { useState } from 'react';

const TodoItem = ({ todo, onRemove, onToggle, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleSave = () => {
    if (newText.trim()) {
      onEdit(newText);
      setIsEditing(false);
    }
  };

  return (
    <li style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
      {isEditing ? (
        <>
          <input value={newText} onChange={(e) => setNewText(e.target.value)} />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          {todo.text}
          <button onClick={onToggle}>{todo.completed ? 'Undo' : 'Complete'}</button>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={onRemove}>Remove</button>
        </>
      )}
    </li>
  );
};

export default TodoItem;
