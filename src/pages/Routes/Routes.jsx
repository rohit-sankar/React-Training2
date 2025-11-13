import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Login from '../../components/login/Login'
import Home from '../Home/Home'
import Admin from '../Admin/Admin'
import PrivateRoutes from '../Routes/PrivateRoutes'

function Router() {
  return (
    <div>
     <Routes>
        <Route path='/' element={<Login />} />
      <Route path='/Home' element={<PrivateRoutes allowedRoles="user"><Home/></PrivateRoutes>}/>
      <Route path='/Admin' element={<PrivateRoutes allowedRoles="admin"><Admin/></PrivateRoutes>}/>
      <Route path='/unauthorized' element={<><h3>Unauthorized user</h3><p>Redirect to login page</p></>} />
      <Route path='*' element={<Login />} />
     </Routes>
    </div>
  )
}

export default Router
