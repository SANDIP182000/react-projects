import { useState } from 'react';
import Btn from './components/Btn.jsx';
import SelectionCard from './components/SelectionCard.jsx';

function App() {
  const [isture, setIsture] = useState(true);
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);

  return (
    <>
      <Btn
        no="all"
        onClick={() => {
          setIsture((isture === false)? true: false)
          setIsOpen1(false)
          setIsOpen2(false)
          setIsOpen3(false)
        }}
      />
      <Btn
        no="1"
        isOpen={isOpen1}
        onClick={() => {
          setIsOpen1((open) => !open);
          if (isture) {
            setIsOpen2(false)
            setIsOpen3(false)
          }
        }}
      />
      <SelectionCard isOpen={isOpen1} />

      <Btn
        no="2"
        isOpen={isOpen2}
        onClick={() => {
          setIsOpen2((open) => !open);
          if (isture) {
            setIsOpen1(false)
            setIsOpen3(false)
          }
        }}
      />
      <SelectionCard isOpen={isOpen2} />

      <Btn
        no="3"
        isOpen={isOpen3}
        onClick={() => {
          setIsOpen3((open) => !open);
          if (isture) {
            setIsOpen1(false)
            setIsOpen2(false)
          }
        }}
        />
      <SelectionCard isOpen={isOpen3} />
    </>
  );
}

export default App;
