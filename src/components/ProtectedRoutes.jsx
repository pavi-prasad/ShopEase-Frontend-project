import React from 'react'
import { Navigate } from 'react-router-dom'
import { useContext } from 'react'
import AuthContext from '../contexts/AuthContext'

const ProtectedRoutes = ({children}) => {
    const {currentUser} = useContext(AuthContext)
    return currentUser ? children : <Navigate to={'/login'} replace/>
}

export default ProtectedRoutes
