import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import TodoList from './components/TodoList';
// import ToDoDisplay from './components/ToDoDisplay';
import { Route, Routes } from 'react-router-dom';
import { useAuth0, User } from "@auth0/auth0-react";
import LandingPage from './LandingPage';
import AuthenticationGuard from './AuthenticationGuard';
import CallbackPage from './CallbackPage';
import UserContext from './context/UserContext';
import Login from './components/Login';


function App() {

  const { isLoading } = useAuth0();

  if (isLoading) {
    return <div>Loading...</div>;
  } 
  const userInfo = { name: 'John Doe', isLoggedIn: true };
  

  return (
    <UserContext.Provider value={{ user: userInfo, setUser: () => {} }}>
      <Routes>

        <Route path="/" element={<LandingPage />} />
        <Route path="/todos" element={<AuthenticationGuard component={TodoList} />} />
        {/* <Route path="/todo-list" element={<AuthenticationGuard component={ToDoDisplay} />} /> */}
        <Route path="/callback" element={<CallbackPage />} />
        <Route path="/Login" element={<AuthenticationGuard component={Login} />} />
         </Routes>
    </UserContext.Provider>
  );
}

export default App; 

