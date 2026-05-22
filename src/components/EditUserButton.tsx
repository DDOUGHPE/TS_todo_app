import React from "react";
import { Button } from "react-bootstrap";
import { useState } from "react";
import type { UserData } from "./User";


const EditUserButton: React.FC = () => {
    const [newName, setNewName] = useState('');

const SaveUserName: React.FC = () => {
    setNewName(newName)
}
    
    return (
        <div className="edit-user">
            <input 
                type="text"
                placeholder="Enter new name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
            />
            <Button variant="primary" onClick={SaveUserName} className="ml-2">
                Update User
            </Button>
            <p>{newName}</p>
        </div>
    );
}

export default EditUserButton;
export type {UserData};