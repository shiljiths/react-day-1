import React, { useState } from 'react'

const Contact = () => {
  const[inputData , setInputData ] = useState('')
  return (
    <div>
      <h1>Contact</h1>
      <input 
      type="text"
      onChange={(e)=> setInputData(e.target.value)} />
      <p>{inputData}</p>
    </div>
  );
}

export default Contact
