import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Titel, Button, ShowCount, Msg } from './components';


function App() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  const increaseByOne = useCallback(()=>{
    setCount1(count1 => count1 + 1)
  }, []);

  const increaseByFive = useCallback(()=>{
    setCount2(count2 => count2 + 5)
  }, []);

  const fn = useCallback(()=>({name: "deep"}),[])


  return(
    <>
      <Titel/>
      <br />
      <Msg value={fn}/>
      <hr />
      <ShowCount count = {count1}/>
      <br />
      <Button fn = {increaseByOne}>count by one</Button>
      <br />
      <br />
      <ShowCount count = {count2}/>
      <br />
      <Button fn = {increaseByFive}>count by five</Button>
    </>
  )
}

export default App;