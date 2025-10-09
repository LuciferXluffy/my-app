import React from 'react'
import { useState , useContext } from 'react'
import UserContext from '../Context/userContext'

const Profile = () => {
    const {user} = useContext(UserContext);
 if(!user) return <div> Please Login</div>
 
 return <div>Welocme : {user.userName}</div>
}

export default Profile
