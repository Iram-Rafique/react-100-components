// import api from "./api";

// import React, { useState, useEffect } from "react";

// function Todo3() {
//   const [formData, setFormData] = useState({ todo: "" });
//   const [submissions, setSubmissions] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   // Fetch todos on mount
//   useEffect(() => {
//     const fetchTodos = async () => {
//       setLoading(true);
//       setError("");
//       try {
//         const res = await api.get("/todos");
//         setSubmissions(res.data);
//       } catch (err) {
//         setError("Failed to fetch todos");
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTodos();
//   }, []);

//   // Handle form input
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   // Handle add/update
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!formData.todo.trim()) return; // ignore empty todos

//     setLoading(true);
//     setError("");

//     try {
//       if (editId === null) {
//         // Add new todo
//         const res = await api.post("/todos", formData);
//         setSubmissions((prev) => [...prev, res.data]);
//       } else {
//         // Update existing todo
//         await api.put(`/todos/${editId}`, formData);
//         setSubmissions((prev) =>
// Old state + changes = new state or keep the same task:task
//           prev.map((t) => (t.id === editId ? { ...t, ...formData } : t))
//         );
//         setEditId(null);
//       }
//       setFormData({ todo: "" });
//     } catch (err) {
//       setError("Failed to save todo");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Delete todo
//   const deleteItem = async (id) => {
//     setLoading(true);
//     setError("");
//     try {
//       await api.delete(`/todos/${id}`);
//       setSubmissions((prev) => prev.filter((t) => t.id !== id));
//     } catch (err) {
//       setError("Failed to delete todo");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Edit todo
//   const editItem = (todo) => {
//     setFormData({ todo: todo.todo });
//     setEditId(todo.id);
//   };

//   return (
//     <div>
//       <h2>Todo List</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="todo"
//           value={formData.todo}
//           onChange={handleChange}
//           placeholder="Enter todo"
//         />
//         <button type="submit" disabled={loading}>
//           {editId ? "Update" : "Add"}
//         </button>
//       </form>

//       {error && <p>{error}</p>}
//       {loading && <p>Loading...</p>}

//       <ul>
//         {submissions.map((item) => (
//           <li key={item.id}>
//             <span>{item.todo}</span>
//             <div>
//               <button onClick={() => editItem(item)}>Edit</button>
//               <button onClick={() => deleteItem(item.id)}>Delete</button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default Todo3;
// import React, { useEffect, useState } from 'react'
// import api from './api'

// function Todo4() {
//   const[formData,setFormData] =useState({todo:''})
//   const[submissions,setSubmissions] = useState([])
//   const [editId,setEditId] = useState(null)

//   useEffect(()=>{
//     const fetchTodo = async()=>{
// const res = await api.get('/todos')
// setSubmissions(res.data)
//     }
//      fetchTodo()
//   },[])
//   const handleChange = (e)=>{
//     const{name,value} = e.target
//     setFormData(pre=>({...pre,[name]:value}))

//   }
// const handleSubmit = async(e)=>{
//   e.preventDefault()
//   if(!formData.todo.trim()) return

// if(editId === null){

//        const res = await api.post('/todos',formData)
//        setSubmissions((pre)=>[...pre,res.data])
//     }
//     else{
//       await api.put(`/todos/${editId}`,formData)
//       setSubmissions((pre)=>
//       pre.map(task=>task.id === editId?{...task,...formData}:task))
//     }
//     setEditId(null)
//   setFormData({todo:''})
// }
// const editTodo =(todo)=>{
//   setFormData({todo:todo.todo})
//   setEditId(todo.id)

// }
// const deleteTodo = async(id)=>{
//   try{
//   await api.delete(`/todos/${id}`)
//   setSubmissions((prev) => prev.filter((t) => t.id !== id));
//   }

//   catch(error){
// console.error(error)
//   }

// }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}  action="">
//         <input
//           type="text"
//           name="todo"
//           value={formData.todo}
//           onChange={handleChange}
//         />
//         <input type="submit" />
//       </form>
//    <ul>
//     {submissions.map((item)=>(
//       <>
//       <li>{item.todo}</li>
//       <button onClick={()=>editTodo(item)}>Edit</button>
//       <button onClick={()=>deleteTodo(item.id)}>Delete</button>
//       </>
//     ))}
//    </ul>
//     </div>
//   );
// }

// export default Todo4
import React, { useEffect, useState } from "react";
import api from "./api";

function Todo4() {
  const [formData, setFormData] = useState({ todo: "" });
  const [submissions, setSubmissions] = useState([]);
  const[editId,setEditId] = useState(null)

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const res = await api.get("/todos");
        console.log("Full response:", res.data);
        setSubmissions(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchTodo();
  }, []);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((pre) => ({ ...pre, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.todo.trim()) return;
    if(editId === null){
 const res = await api.post("/todos", formData);
 console.log(res.data);
 setSubmissions((pre) => [...pre, res.data]);
    }
    else{
await api.put(`/todos${editId}`,formData);
setSubmissions(pre=>

  pre.map(task=>
      task.id === editId?
    [...task,formData]:task))
    }
   
    setFormData({ todo: "" });
  };
const deleteItem = async (id) => {

    try {
      await api.delete(`/todos/${id}`);
      setSubmissions((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
  
      console.error(err);
    } 
  };
  const editItem =(todo)=>{
    setFormData({todo:todo.todo})
    setEditId(todo.id)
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
        <input type="submit" />
      </form>
      <ul>
        {submissions.map((item) => {
          return (
            <li key={item.id}>
              {item.todo}
              <button onClick={()=>deleteItem(item.id)}>Delete</button>
              <button onClick={()=>editItem(item)}>edit</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Todo4;
