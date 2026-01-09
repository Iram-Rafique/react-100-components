import React, { useState } from "react";

function Form() {
  const [formData, setFormData] = useState({ userName: "", email: "" ,agreement:false,});
  const [submissions, setSubmissions] = useState([]);

  function handleChange(e) {
    //  is the same as saying  ,here e is event and targrt is html input that triggered the event
    //const name = e.target.name;
    // const value = e.target.value;

    const { name, value ,type,checked} = e.target;
    //...Data (Spread operator)This copies all prev(existing) properties in Data.
    //     [name]: value (Computed property name)

    // The square brackets mean:

    // “Use the value of the variable name as the key”

    // Example:

    // name = "email"
    // value = "test@example.com"
    setFormData((pre)=> ({...pre, 
      [name]: type === 'radio' ?checked : value }));
  }
  function handleSubmit(e) {
    e.preventDefault();
 

// Arrays can be unpacked (spread) as lists.
// Objects can only be copied by keys...submission []
    setSubmissions(pre =>([...pre, formData]));
    console.log(formData);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            name="userName"
            value={formData.userName}
            onChange={handleChange}
          />
        </label>
        <label>
          Email
          <input
            type="email"
            name="email" /// if missing wont be able to type
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        <label>
          Do you agree?
          <input
            type="radio"
            name="agreement"
            checked={formData.agreement}
            onChange={handleChange}
          />
        </label>

        <button type="submit">Submit</button>
      </form>
      {/* Short answer (memorise this) React needs something to render. map()
      returns JSX. forEach() returns nothing. That’s the whole reason. */}
      {Array.isArray(submissions) &&
        submissions.map((item, index) => (
          <div key={index}>
            <p>{item.email}</p>
            <p>{item.userName}</p>
            <p>{item.agreement ? "agreed" : "not agreed"}</p>
          </div>
        ))}
    </div>
  );
}

export default Form;


