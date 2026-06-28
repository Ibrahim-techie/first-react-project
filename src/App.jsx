import { useState } from "react";

import "./App.css";

function App() {
  const [color, setColor] = useState("lightblue");

  return (
    <div
      className="w-full h-screen duration-200 flex justify-center"
      style={{ background: color }}
    >
      <div className="flex flex-wrap justify-center fixed bottom-4 bg-amber-100 px-4 py-2 rounded-xl gap-3 shadow-black shadow-md">
        <button className="w-20 h-8 rounded-xl bg-red-600 text-black border border-black shadow-lg px-1 py-1" onClick={()=>setColor('rgb(226, 0, 11)')}>
          RED
        </button>
        <button className="w-20 h-8 rounded-xl bg-yellow-200 text-black border border-black shadow-lg px-1 py-1 " onClick={()=>setColor('rgb(251, 236, 131)')} >
          YELLOW
        </button>
        <button className="w-20 h-8 rounded-xl bg-orange-400 text-black border border-black shadow-lg px-1 py-1" onClick={()=>setColor('rgb(253, 136, 4)')}>
          ORANGE
        </button>
        <button className="w-20 h-8 rounded-xl bg-violet-400 text-black border border-black shadow-lg px-1 py-1" onClick={()=>setColor('rgb(163, 130, 251)')}>
          VIOLET
        </button>
        <button className="w-20 h-8 rounded-xl bg-green-400 text-black border border-black shadow-lg px-1 py-1" onClick={()=>setColor('rgb(5, 220, 112)')}>
          GREEN
        </button>
        <button className="w-20 h-8 rounded-xl bg-purple-400 text-black border border-black shadow-lg px-1 py-1" onClick={()=>setColor('rgb(191, 120, 251)')}>
          PURPLE
        </button>
      </div>
    </div>
  );
}

export default App;
