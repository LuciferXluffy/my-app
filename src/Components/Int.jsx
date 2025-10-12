import React, { useState } from 'react'

const Int = () => {
    const [show , setShow] = useState(false);
    const [input, setInput] = useState("");
  return (
    <div>
      <button onClick={() => {setShow((prev) => !prev)}}>{show ? 'visible' : 'hidden'}</button>
      {show && <input type="text" placeholder='type Something' value={input} onChange={(e) => setInput(e.target.value)}/>}
    </div>
  )
}

export default Int