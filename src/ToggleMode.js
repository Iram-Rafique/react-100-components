import { useState } from "react";
import "./Toggle.css";
function  ToggleMode() {
  const [dark, setDark] = useState(false);

  return (
//     Means:

// 👉 IF dark is true
// → use "dark"

// 👉 ELSE (dark is false)
// → use "" (empty string, no class)
    <div className={dark ? "dark" : ""}>
      <h1>Hello</h1>
      <button onClick={() => setDark(!dark)}>Toggle</button>
    </div>
  );
}
export default ToggleMode
