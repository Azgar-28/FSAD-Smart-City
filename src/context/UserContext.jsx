// src/context/UserContext.jsx

import React, { createContext, useState, useContext } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [username, setUsername] = useState(null);

    const setUser = (name) => {
        setUsername(name);
    };

    const clearUser = () => {
        setUsername(null);
    };

    return (
        <UserContext.Provider value={{ username, setUser, clearUser }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);
