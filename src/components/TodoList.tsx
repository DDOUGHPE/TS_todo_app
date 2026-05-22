import React, { useState } from 'react';
import LogoutButton from './LogoutButton';
import EditUserButton from './EditUserButton';

type Todo = {
  id: number;
  task: string;
  description: string;
  completed: boolean;
}

const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTask, setNewTask] = useState<string>('');
  const [newDescription, setNewDescription] = useState<string>('');

  const addTodo = (): void => {
    if (newTask.trim() !== '') {
      const newTodo: Todo = {
        id: Date.now(),
        task: newTask,
        description: newDescription,
        completed: false,
      };

      setTodos([...todos, newTodo]);
      setNewDescription('');
      setNewTask('');
    }   
  };

  const toggleTodo = (id: number): void => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number): void => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const editToDo = (id: number, newTask: string, newDescription: string): void => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, task: newTask, description: newDescription } : todo
      )
    );
  };


  
  return (
    <div className='todo-list'>
      <h2 className='title'>Your Todo List</h2>
      <EditUserButton /> 
      <div className="mb-3">  
      </div>
      {todos.length > 0 && ( 
          <div className="mb-3"> 
            {todos.length > 0 && <p className="text-muted">You have {todos.length} {todos.length === 1 ? 'task' : 'tasks'}.</p>}
          </div>
      )}
        {todos.map((todo) => (
          <div key={todo.id} className='d-flex align-items-center'>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span
              style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
              }}
            >
              {todo.task}
              {todo.description && <small className="text-muted"> - {todo.description}</small>}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
            <button onClick={() => editToDo(todo.id, prompt('New Task Name:', todo.task) || todo.task, prompt('New Description:', todo.description) || todo.description)}>✏️</button>
          </div>
        ))}
      
      <div className="input-group">
        <input
          type="text"
          placeholder="Task Name"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="form-control me-2"
        />
        <br />
        <br />
        <input
          type="text"
          placeholder="Description (optional)"
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
          className="form-control me-2"
        />
        <button onClick={addTodo} className="btn btn-primary">Add Todo</button>
        <LogoutButton />
      </div>
    </div>
  );
}

export default TodoList;
export type { Todo };