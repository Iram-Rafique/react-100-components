// import React, { useState } from "react";

// function Search() {
//   const fruits = ["apple", "banana", "pear"];
//   const [search, setSearch] = useState("");

//   const filteredFruits = fruits.filter((fruit) =>
//     fruit.toLowerCase().includes(search.toLowerCase())
//   );

//   function capitalize(fruit) {
//     return fruit[0].toUpperCase() + fruit.slice(1);
//   }

//   function clearSearch() {
//     setSearch("");
//   }

//   return (
//     <div>
//       <input
//         type="text"
//         placeholder="Search fruit..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <button onClick={clearSearch}>Clear</button>

//       {/* NOT FOUND MESSAGE */}
//       {filteredFruits.length === 0 && search !== "" && <p>❌ Not found</p>}

//       <ul>
//         {filteredFruits.map((fruit, index) => (
//           <li key={index}>{capitalize(fruit)}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default Search;

// ///once learn this learn debounce
import { useState,useEffect } from "react";

function Search() {
  const fruits = ["orange", "banana", "mango"];
  const [search, setsearch] = useState("");
  // useEffect(() => {
  //   if (!search) return;

  //   const timer = setTimeout(() => {
  //     setsearch("");
  //   }, 2000); // 2 seconds after typing stops

  //   return () => clearTimeout(timer);
  // }, [search]);



  const handleSubmit = (e) => {
    e.preventDefault();


  };

  const filteredFruits = fruits.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );
  // if input is not empty 
  const hasSearch = search.trim().length > 0;


  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your search"
          name="search"
          value={search}
          onChange={(e) => setsearch(e.target.value)}
        />
      </form>
      {filteredFruits.length === 0 && hasSearch && <p>Not Found</p>}
      {hasSearch&&
        filteredFruits.map((fruit, index) => <li key={index}>{fruit}</li>)}
    </div>
  );
}

export default Search;
