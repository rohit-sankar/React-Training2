import React, { useState } from 'react';
import { IoEyeOutline } from "react-icons/io5";
import ModalExample from '../../components/Modal/Modal';

function Admin() {
  const [showInput, setShowInput] = useState(false);

  return (
    <div>
    <ModalExample />
      <h1>Admin Page</h1>
      <button onClick={() => setShowInput(!showInput)}>{showInput ? "hide" : <IoEyeOutline />}</button>

      {showInput ? (
        <>
          <br />
          <h4>Input</h4>
          <input type="text" placeholder="Enter something..." />
        </>
      ):(
        <>
          <h5>Input is hidden</h5>
        </>
      )}
    </div>
  );
}

export default Admin;
