import { useState, useRef, useEffect } from "react";

function App1() {
  // state with type inference (string)
  const [inputValue, setInputValue] = useState<string>("");

  // ref with explicit number type
  const count = useRef<number>(0);

  useEffect(() => {
    count.current += 1;
  });

  return (
    <>
      <p>Type in the input field:</p>

      <input
        type="text"
        value={inputValue}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setInputValue(e.target.value)
        }
      />

      <h1>Render Count: {count.current}</h1>
    </>
  );
}

export default App1;
