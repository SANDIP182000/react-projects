import React, {useContext} from 'react'
import userContext from '../context/userContext.js'

function Profile() {

    const {user} = useContext(userContext)

    return <div>Welcome { user }</div>
}

export default Profile