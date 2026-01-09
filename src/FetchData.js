import React, { useEffect, useState } from "react";

function FetchData() {
  const [data, setData] = useState([]);
  console.log(data);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      setLoading(true);
      setError(null);
      //dont forget await and store res in a variable
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await res.json();
        // users.sort((a,b)=>
        //     a.id-b.id
        // )
        const sortedUsers = [...users].sort((a, b) =>
          a.name.localeCompare(b.name)
        );

        setData(sortedUsers);

        console.log(users);
      } catch (error) {
        setError("Error gettig user");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    getUser();
  }, []);
  return (
    <div>
      <ul>
        {data.map((user) => (
          ///dont forget () for return
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FetchData;
