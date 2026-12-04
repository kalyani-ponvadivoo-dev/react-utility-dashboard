import { useState } from "react";
function Counter(){
     const [count, setcount] = useState(0)
     
    return(
        <>
        <h1>Counter</h1>
      <h3>{count}</h3>
      <button onClick={() => setcount(count + 1)}>Increment</button>
      <button onClick={()=>{if(count > 0) (setcount(count-1))}}>Decrement</button>
      <button onClick={() => setcount(0)}>Reset</button>
      { count === 0 && (<p className="message">Minimum Limit reached</p>) }

        </>
    )
}

export default Counter