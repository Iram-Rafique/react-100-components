// import React, { useState } from "react";

// function SlideShow() {
//   const images = [
//     "/images/image1.jpg",
//     "/images/image2.jpg",
//     "/images/image3.jpg",
//   ];

//   const [index, setIndex] = useState(0);
// // Last image loops back to the first.3+1 =4%4 =0
// function nextImage() {
//   setIndex((prev) => (prev + 1) % images.length);
// }

// // First image loops back to the last.0-1+4=3
// function backImage() {
//   setIndex((prev) => (prev - 1 + images.length) % images.length);
// }


//   return (
//     <div>
//       <img src={images[index]} alt="slide" width="250" />
//       <br />
//       <button onClick={nextImage}>Next</button>
//       <button onClick={backImage}>Back</button>
//     </div>
//   );
// }

// export default SlideShow;
import React, { useState } from 'react'
    
function Slide() {
  const images = [
    "/images/image1.jpg",
    "/images/image2.jpg",
    "/images/image3.jpg",
  ];
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    

    setIndex((pre) => (pre + 1) % images.length);
  };
  const handleBack = () => {
    setIndex((pre) => (pre - 1 + images.length) % images.length);
  };
  return (
    <div>
      <img src={images[index]} alt=""  style={{height:'300px', width:'300px'}}/>
      <button onClick={handleNext}>Next</button>
      <button onClick={handleBack}>Back</button>
    </div>
  )
}

export default Slide
