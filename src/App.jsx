import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <div className="Count-container">
          <h1>Count {count}</h1>

          <div className="button-container">
            <button onClick={() => setCount(count + 1)}>Increase</button>  
            <button onClick={() => setCount(count - 1)}>decrease</button> 
            <button onClick={() => setCount(0)}>reset</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
