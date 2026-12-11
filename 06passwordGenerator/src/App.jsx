import { useState, useEffect, useCallback, useRef} from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [numAllowed, setNumAllwoed] = useState(true);
  const [charAllowed, setCharAllwoed] = useState(true);
  const [password, setPassword] = useState("")
  const passwordRef = useRef(null);
  const [copyColor, setCopyColor] = useState("")

  const copyPassword = useCallback(function () {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
    setCopyColor("rgb(180, 105, 255)")
  },[password])
  const generatePassword = useCallback(
    (length)=>{

    let password = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    let num = "0123456789"
    let spChar = "~`!@#$%^&*()_-+={}[]|\\\";',./<>?"

    if (numAllowed) (str = str + num);
    if (charAllowed) (str = str + spChar);

    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length)
      password += str.charAt(char)
    }
    setCopyColor("rgb(220, 193, 248)")
    return password

  }, [charAllowed, numAllowed, length, setPassword]
);


  useEffect(() => {
    const password = generatePassword(length)
    setPassword(password)
  }, [charAllowed, numAllowed, length, generatePassword]);


 return (
  <>
    <div id='inputDev'>
        <input id='input' type="text" value={password} ref={passwordRef} readOnly/>
        <button style={{backgroundColor: copyColor}} onClick={copyPassword} id="copy">copy</button>
        <div id='rangeDiv'>
          <input
            type="range"
            id="range"
            min="0"
            max="20"
            value={length}
            step="1"
            onChange={(event) => setLength(Number(event.target.value))}
          />
          <label htmlFor="range">length ({length})</label>
        </div>

        <div id='numDiv'>
          <input onClick={(event => setNumAllwoed(event.target.checked))} type="checkbox" id="number" checked={numAllowed} />
          <label htmlFor="number">number</label>
        </div>

        <div id='charDiv'>
          <input onClick={event => setCharAllwoed(event.target.checked)} type="checkbox" id="character" checked={charAllowed} />
          <label htmlFor="character">character</label>
        </div>

    </div>
  </>
 )
}

export default App
