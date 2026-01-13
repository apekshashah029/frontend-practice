import { useState, type FC } from 'react';

/**
 * Counter Component
 * -----------------
 * - Displays a title
 * - Shows a count starting at 0
 * - Increments count when button is clicked
 */
const Counter: FC = () => {
  // Explicit type inference: count is number
  const [count, setCount] = useState<number>(0);

  return (
    <div>
      <h1>Counter</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <p>Count: {count}</p>
    </div>
  );
};

export default Counter;
