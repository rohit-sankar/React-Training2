import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
    const navigate = useNavigate();
    const back = () => {
        navigate('/');
    }
  return (
    <div>
      <h1>Welcome home</h1>
      <button onClick={back} >BACK</button>
    </div>
  )
}

export default Home
