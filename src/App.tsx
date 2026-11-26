import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [list, setList] = useState([1, 2, 3, 4, 5, 6, 7, 8]);
  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleUpdateList = () => {
    const maxData = Math.max(...list);

    setList([...list, maxData + 1]);
  };

  return (
    <div className="text-center justify-center text-3xl">
      <h1>Count is: {count}</h1>

      <button onClick={handleIncrement}>+</button>

      <button onClick={handleUpdateList}> update array </button>

      <ul>
        {list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
