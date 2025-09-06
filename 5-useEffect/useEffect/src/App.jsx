import { useState, useEffect } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [sec, setSec] = useState(0);
  const incrementCount = () => {
    setCount((prevCount) => {
      return prevCount + 1;
    });
  };

  useEffect(() => {
    console.log(`the count is ${count}`);

    return () => {
      console.log("clensed!");
    };
  }, [count]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSec((count) => count + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <h2>been here for {sec}secs</h2>
      <h1>the count is {count}</h1>
      <button onClick={incrementCount}>ADD</button>
    </>
  );
}
