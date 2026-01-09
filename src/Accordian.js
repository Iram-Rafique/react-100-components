// import React, { useState } from 'react'

// function Accordian() {
//     const [activeAccordian,setActiveAccordian] =useState(null)
//     const accordians =[
//         {id:'accordian1',lable:'section1',content:'section 1 content'},
//         {id:'accordia2',lable:'section1',content:'section 2 content'},
//         {id:'accordian3',lable:'section1',content:'section 3 content'}

//     ]
//   return (
//     <div>
//         {
//             accordians.map(accordian=>(
//                 <div key={accordian.id} onClick={()=>setActiveAccordian(accordian.id)}>{accordian.lable}</div>
//             ))
//         }
//        <div>{accordians.find(accordian=>accordian.id===activeAccordian)?.content}</div>

//     </div>
//   )
// }

// export default Accordian
import React, { useState } from "react";
import "./accordian.css";

function Accordian() {
  const [activeAccordian, setActiveAccordian] = useState(0);
  const accordians = [
    { id: 1, label: "section1", content: "section 1 content" },
    { id: 2, label: "section2", content: "section 2 content" },
    { id: 3, label: "section13", content: "section 3 content" },
  ];
  return (
    <div className="accordian-container">
      {accordians.map((accordian) => (
        <div className="acccordian-content">
          <div
            className="accordian-header"
            key={accordian.id}
            onClick={() => setActiveAccordian(accordian.id)}
          >
            {accordian.label}
          </div>
          <div
            className={`accordian-content ${
              activeAccordian === accordian.id ? "show" : ""
            }`}
          >
            {accordian.content}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Accordian;
