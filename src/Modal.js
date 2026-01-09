import React, { useState } from "react";
import "./Modal.css";
function Modal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open</button>

 
        <div className={`modal-container ${isOpen?'show':''}`}>
          <div className="modal-content">
            <p>I am modal</p>
            <button onClick={() => setIsOpen(false)}>Close</button>
          </div>
        </div>
     
    </>
  );
}
export default Modal;
