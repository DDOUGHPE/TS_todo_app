import type { Todo } from './TodoList';
import { useAuth0 } from "@auth0/auth0-react";
import React from 'react';
// import Login from '../Login';

const ToDoDisplay: React.FC = () => {
    const { user, isAuthenticated, getAccessTokenSilently } = useAuth0();

    if(!isAuthenticated){
        return <div>Not authenticated</div>
    }

    if(!user){
        return <div>No user profile</div>
    }

    getAccessTokenSilently().then(token => console.log('token', token))
    
  const todos: Todo[] = [];
  console.log("Tasks ", todos);

  return (
    <div> 
    <br />
      {todos.map((todo, index) => (
        <div key={index}>
          <h3 className="text-dark text-xl font-weight-bold"> {todo.task}</h3>
          <p className="text-muted text-sm font-weight-normal">{todo.description} - {todo.completed ? "Completed" : "Incomplete"}</p>
          <div className="mb-3"><button className="btn btn-primary">Edit Task</button></div>
        </div>
      ))}
    </div>
  );
}

export default ToDoDisplay;