// import React, { useState } from "react";

// function TabInterface() {
//   const [activeTab, setActiveTab] = useState("tab1");

//   const tabs = [
//     { id: "tab1", label: "Tab 1", content: "Content 1" },
//     { id: "tab2", label: "Tab 2", content: "Content 2" },
//     { id: "tab3", label: "Tab 3", content: "Content 3" },
//   ];

//   return (
//     <div>
//       {/* Tab buttons */}
//       <div>
//         {tabs.map((tab) => (
//           <button
//             key={tab.id}
//             // className={activeTab === tab.id ? "tab active" : "tab"}
//             onClick={() => setActiveTab(tab.id)}
//           >
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {/* Tab content */}
//       <div className="tabContent">
//         {tabs.find((tab) => tab.id === activeTab)?.content}
//       </div>
//     </div>
//   );
// }

// export default TabInterface;
// import React, { useState } from "react";

// const tabs = [
//   { id: 1, label: "tab1", content: "tab1 content" },
//   { id: 2, label: "tab2", content: "tab2 content" },
//   { id: 3, label: "tab3", content: "tab3 content" },
// ];
// function TabInterface() {
//   const [activeTab, setActiveTab] = useState(0);
//   return (
//     <>
//       {tabs.map((tab) => (
//         <button key={tab.id} onClick={() => setActiveTab(tab.id)}>{tab.label}</button>
//       ))}
//       {tabs.find((tab) => tab.id === activeTab)?.content}
//     </>
//   );
// }

// export default TabInterface;
import React, { useState } from 'react'

function TabInterface() {
  const [activeTab,setActiveTab] = useState(0)
  const tabs =[
    
    {id:1,lable:'tab1',cotent:'tab 1 content'   } ,
      {id:2,lable:'tab2',cotent:'tab 2 content' }   ,    
    {  id:3,lable:'tab3',cotent:'tab 3 content' }  ,

    
  ]
  return (
    <div>
      {tabs.map((tab) => 
        <button key={tab.id} onClick={() => setActiveTab(tab.id)}>
          {tab.lable}
        </button>
      )}
      {tabs.find((tab) => tab.id === activeTab)?.cotent}
    </div>
  );
}

export default TabInterface
