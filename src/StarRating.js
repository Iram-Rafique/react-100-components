// import React, { useState } from "react";
// import "./starrating.css";

// export default function StarRating() {
//   const [rating, setRating] = useState(0);

//   // 1️⃣ Declare data at the top (single source of truth)
//   const stars = [1, 2, 3, 4, 5];

//   return (
//     // “Fill every star whose number is less than or equal to the rating.”
//     <div>
//       {stars.map((star) => (
//         <span
//           key={star}
//           className={`star ${rating >= star ? "show" : ""}`}
//           onClick={() => setRating(star)}
//         >
//           ★
//         </span>
//       ))}
//     </div>
//   );
// }
import React, { useState } from 'react'
import './starrating.css'
function StarRating() {
  const [rating,setRating] =useState(null)
  const stars = [1,2,3,4,5]
  return (
    <div>
      {stars.map((star, index) => (
        <span
          className={`star ${rating >= star ? "show" : ""}`}
          key={index}
          onClick={() => setRating(star)}
        >
          {'\u2605'}
        </span>
      ))}
    </div>
  );
}

export default StarRating
