import {useState, useContext } from 'react';
import userContext from '../context/userContext.js';

function Login() {
    const [username, setUsername] = useState("");
    const [passwords, setPasswords] = useState("");

    const { user, setUser } = useContext(userContext);

    console.log(user);
    

    return ( 
        <>
            <div>
                <h1>login from</h1>

                <input type="text" onBlur={(e)=> setUser(e.target.value)} onChange={(e)=> setUsername(e.target.value)} placeholder='Username'/>

                <input type="text" onBlur={(e)=> setPasswords(e.target.value)} placeholder='Password'/>

                <p>hello { username }</p>
            </div>
        </>
     );
}

export default Login;