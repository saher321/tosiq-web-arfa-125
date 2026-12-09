import React from 'react'
import { useAuth } from '../store/useAuth.js'
import { Navigate, Outlet } from 'react-router'

const AuthRoutes = () => {
    const isAuthenticated = useAuth(state => state.isAuthenticated)
    return isAuthenticated ? <Navigate to={"/dashboard"} replace={true}/> :
    <Outlet />
}

export default AuthRoutes