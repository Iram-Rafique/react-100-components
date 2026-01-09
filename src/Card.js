
import React from 'react'
import './Card.css'

function Card() {
  return (
    <div>
      <div className="container">
        <div className="content">
          <div className="front">
            <p>fron of the card</p>
          </div>
          <div className="back">
            <p>back of the card</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card
