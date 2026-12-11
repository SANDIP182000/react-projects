import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Treeview } from "./Context.jsx"


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Treeview>
      <App />
    </Treeview>
  </StrictMode>,
)
