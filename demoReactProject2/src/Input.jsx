// import React, { useContext } from 'react';
// import userContext from './context.jsx' ;

// function Input() {

//     const {setUser} = useContext(userContext)
//     return ( 
//         <>  <label htmlFor="input"></label> what is your name.
//             <input onChange={(e)=>setUser(e.target.value)} type="text" id='input' placeholder='username'/>
//         </>
//      );
// }

// export default Input;






import { useHello } from './context.jsx' ;

function Input() {
    const { setUser } = useHello();

    return (
        <>
            <label htmlFor="input">What is your name?</label>
            <input
                onChange={(event) => setUser(event.target.value)}
                type="text"
                id="input"
                placeholder="username"
            />
        </>
    );
}

export default Input;