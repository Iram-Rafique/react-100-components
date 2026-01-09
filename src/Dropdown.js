import React, { useState } from 'react'
import './Dropdown.css'
function Dropdown() {
    const[isOpen ,setIsOpen]= useState(false)
  return (
    <div>
        {/* / !isopen  is like toggle in js */}
    <button onClick={()=>setIsOpen(!isOpen)}>Open</button>
    <div className={`dropdown-menu ${isOpen?'show':''}`}>
        <p>Profile</p>
        <p>Contact</p>
        <p>Logout</p>
    </div>
    </div>
  )
}

export default Dropdown
