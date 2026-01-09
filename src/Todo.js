// import React,{useState} from 'react'

// function Todo() {
// const [formData,setFormData] = useState({todo:''})
// const[submissions,setSubmissions] = useState([])
// const [editIndex,setEditIndex] = useState(null)
// function handleChange(e){
//       const{name,value} = e.target
//       setFormData(prev=>({...prev,[name]:value}))

// }
// function handleDelete(deleteIndex){
// setSubmissions(prev=>
//     prev.filter((_,index)=> index !== deleteIndex)
// )
// submissions.filter((__,index)=>index!== deleteIndex)
// }
// function handleEdit(index){
//     setFormData(submissions[index])
//     setEditIndex(index)
// }
// function handleSubmit(e){
//      e.preventDefault();
//     if(editIndex === null){
// setSubmissions((prev) => [...prev, formData]);
//     }
//     else{
//         setSubmissions(prev=>
//             prev.map((item,index)=>

//             index === editIndex ?  formData:item
//             ))

//             setEditIndex(null)
//     }
//     setFormData({todo:''})

// }
//   return (
//     <div>
//       <form action="" onSubmit={handleSubmit}>
//         <input type="text"
//         name='todo'
//         value={formData.todo}
//         onChange={handleChange} />
//       </form>
//       {submissions.map((item,index)=>{
// return (
//   <>
//     <p key={index}>{item.todo}</p>
//     <button onClick={()=>handleDelete(index)}>Delete</button>
//     <button onClick={()=>handleEdit(index)}>Edit</button>
//   </>
// );
// })}
//     </div>
//   );
// }

// export default Todo

import React, { useState } from "react";

function Todo() {
  const [formData, setFormData] = useState({ todo: "" });
  const [submissions, setSubmissions] = useState([]);
  const[editIndex,setEditIndex] = useState(null)
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((pre) => ({
      ...pre,
      [name]: value,
    }));
  }
  function handleEdit(index){
setFormData(submissions[index])
setEditIndex(index)
  }
  function handleDelete(deleteIndex){
setSubmissions(pre=>
    pre.filter((__,index)=>
    index !== deleteIndex)
)
  }
  function handleSubmit(e) {
    e.preventDefault();

        if(editIndex === null){
    setSubmissions((prev) => [...prev, formData]);
  }
else{
  setSubmissions(pre=>
    pre.map((item,index)=>
        index === editIndex ?formData:item
    )
   
  )
 setEditIndex(null);
}
  setFormData({todo:''})

}
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input
          type="text"
          name="todo"
          value={formData.todo}
          onChange={handleChange}
        />
      </form>
      {Array.isArray(submissions)&&
        submissions.map((item, index) => {
         
            return (
              <>
                <p key={index}>{item.todo}</p>
                <button onClick={()=>handleDelete(index)}>Delete</button>
                <button onClick={()=>handleEdit(index)}>edit</button>
              </>
            );
        })}
    </div>
  );
}

export default Todo;
