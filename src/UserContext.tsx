import { createContext } from 'react';

const UserContext = createContext({
  user: { name: '', isLoggedIn: false },
  setUser: () => {}
}); 

export default UserContext;