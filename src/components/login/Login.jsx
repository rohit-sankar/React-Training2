import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState('')
    const navigate = useNavigate();

    console.log(username);

    const handleSubmit = () => {
        localStorage.setItem('username', username);
        if (username == "admin"){
    navigate('/admin');
}
else if (username == "user"){
    navigate('/home');
}
    }


  return (
    <div>
    <h2>Login Page</h2>
      <input
            className='inpt'
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button className='btn' onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login
