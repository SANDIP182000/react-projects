// import {createContext} from 'react';
// const userContext = createContext();
// export default userContext;


import React, { useState } from 'react';
import userContext from './userContext.js';


const UserContextProvider = ({ children })=> {
    const [user, setUser] = useState("");

    return (
        <userContext.Provider value={{user, setUser}}>
            {children}
        </userContext.Provider>
    )
}

export default UserContextProvider