// import React, { useState } from "react";

// function Todo2() {
// //   formData holds what the user is typing.
// // submissions holds what the user has submitted.
// // setFormData changes what’s in the input.
// // setSubmissions changes what’s in the list.
//   const [formData, setFormData] = useState({ todo: "" });
//   const [submissions, setSubmissions] = useState([]);
//   //   Track WHICH item is being edited
//   const [editIndex, setEditIndex] = useState(null);

//   function handleChange(e) {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   }
//   function deleteItem(indexToDelete) {
//     // Button click → passes index

//     // Function receives it as indexToDelete
//     setSubmissions((prev) => {
//       prev.filter((_, index) => indexToDelete !== index);
//     });
//   }
//   function startEdit(index) {
//     setFormData(submissions[index]); // put text in input
//     setEditIndex(index); // remember which item
//   }

//   function handleSubmit(e) {
//     e.preventDefault();
//     if (editIndex === null) {
//       setSubmissions((prev) => [...prev, formData]);
//     } else {
//       setSubmissions((prev) =>
// //         If this item is the one being edited → use formData
// // Otherwise → keep the original item
//         prev.map((item, index) => (index === editIndex ? formData : item))
//       );
//       setEditIndex(null); // stop editing
//     }
//     setFormData({ todo: "" });
//   }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <label>
//           ENTER YOUR Task
//           <input
//             type="text"
//             name="todo"
//             value={formData.todo}
//             onChange={handleChange}
//           />
//         </label>
//       </form>
//       {Array.isArray(submissions) &&
//         submissions.map((item, index) => {
//           return (
//             <ul key={index}>
//               <li>{item.todo}</li>
//               <button onClick={() => deleteItem(index)}>Delete</button>
//               <button onClick={() => startEdit(index)}>Edit</button>
//             </ul>
//           );
//         })}
//     </div>
//   );
// }

// export default Todo2;
// import React, { useState } from "react";

// function Todo2() {
//   const [formData, setFormData] = useState({ todo: "" });
//   const [submissions, setSubmissions] = useState([]);
//   const [editIndex, setEditIndex] = useState(null);
//   function handleChange(e) {
//     const { name, value } = e.target;
//     setFormData((pre) => ({
//       ...pre,
//       [name]: value,
//     }));
//   }
//   function edit(index) {
//     setFormData(submissions[index]);
//     setEditIndex(index);
//   }
//   function deleteItem(indexToDelete){
//   setSubmissions((pre)=>{
//     pre.filter((_,index)=>indexToDelete !==index)
//   })

//   }
//   function handleSubmit(e) {
//     e.preventDefault();
//     if (editIndex === null) {
//       setSubmissions((pre) => [...pre, formData]);
//     } else {
//       setSubmissions((pre) =>
//         pre.map((item, index) => (index === editIndex ? formData : item))
//       );
//       setEditIndex(null)
//     }
//     setFormData({todo:''})
//   }
//   return (
//     <div>
//       <form onSubmit={handleSubmit} action="">
//         <input
//           type="text"
//           name="todo"
//           value={formData.todo}
//           onChange={handleChange}
//         />
//       </form>
//       {submissions.map((sub, index) => {
//         return (
//           <>
//             <ul key={index}>
//               <li>{sub.todo}</li>
//             </ul>
//             <button onClick={() => edit(index)}>Edit</button>
//             <button onClick={() => deleteItem(index)}>delete</button>
//           </>
//         );
//       })}
//     </div>
//   );
// }

// export default Todo2;
import React, { useState } from 'react'

function Todo2() {
const [formData,setFormData] = useState({todo:''})
const[submissions,setSubmissions] =useState([])
const[editIndex,setEditIndex] =useState(null)
function handleChange(e) {
  const{name,value} = e.target
  setFormData((pre)=>({...pre,[name]:value}))
}
function deleteItem(itemToDelete){
  setSubmissions(pre=>
    pre.filter((__,index)=>
// Keep this item if its index is not the one we want to delete.”
  index !== itemToDelete
    )
)

}
function editItem(index){
  setFormData(submissions[index])
  setEditIndex(index)

}
function handleSubmit(e){
  e.preventDefault()
  if(editIndex === null){
  setSubmissions(pre=>[...pre,formData])}
  else{
    setSubmissions(pre=>
      pre.map((item,index)=>
        // Only replace the item being edited, keep all others the same
     index === editIndex ?formData:item)
    )
      setEditIndex(null);
  }
setFormData({todo:''})

}
  return (
    <div>
      <form onSubmit={handleSubmit} action="">
        <input type="text"
        name='todo'
        value={formData.todo} 
        onChange={handleChange}/>
      </form>
      <ul>
  {submissions.map((item, index) => (
    <li key={index}>
      {item.todo}
      <button onClick={() => deleteItem(index)}>Delete</button>
      <button onClick={() => editItem(index)}>Edit</button>
    </li>
  ))}
</ul>

      </div>
  )}

export default Todo2;
