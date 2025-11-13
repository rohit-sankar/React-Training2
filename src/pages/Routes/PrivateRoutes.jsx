import React from 'react'
import { Navigate } from 'react-router-dom';

function PrivateRoutes({children, allowedRoles}) {
    const userRole = localStorage.getItem('username');

    if (!userRole){
        return <Navigate to='/' />
    }
    if (allowedRoles !== userRole){
        return <Navigate to='/unauthorized' />
    }

    return children;
}

export default PrivateRoutes
