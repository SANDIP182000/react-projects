import { useState } from 'react';
import Input from './Input.jsx';
import ShowInput from './ShowInput.jsx';
import userContext from './context.jsx';

function App() {
  const [user, setUser] = useState('');

  return (
    <>
      <userContext.Provider value={{ user, setUser }}>
        <Input />
        <ShowInput />
      </userContext.Provider>
    </>
  );
}

export default App;
