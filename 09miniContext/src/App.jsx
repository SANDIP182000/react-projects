import Login from './components/Login.jsx'
import Profile from './components/Profile.jsx'
import UserContextProvider from './context/userContextProvider.jsx'
import userContext from './context/userContext.js'

function App() {

  return (
    <>
      <UserContextProvider>
        <Login/>
        <Profile/>
      </UserContextProvider>
    </>
  )
}

export default App
