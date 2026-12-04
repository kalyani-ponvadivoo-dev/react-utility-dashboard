
import { useState } from "react";

function Random() {
  const [number, setNumber] = useState(null);

  function GenerateNumber() {
    setNumber(Math.floor(Math.random() * 100) + 1);
  }

  return (
    <>
      <h1>Random</h1>

      {number === null ? (
        <p className="message">No number generated yet</p>
      ) : (
        <h3>{number}</h3>
      )}

      <button onClick={GenerateNumber}>
        Random Number
      </button>
    </>
  );
}

export default Random;
