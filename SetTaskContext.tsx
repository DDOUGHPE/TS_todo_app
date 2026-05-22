import React from 'react';

const SetTaskContext = React.createContext({
  taskSet: '',
  setTaskSet: (name: string) => {name},

}); 

export default SetTaskContext;
