import React from "react";

const SetUserContext = React.createContext<React.Dispatch<React.SetStateAction<User | null>> | null>(null);

export default SetUserContext;
