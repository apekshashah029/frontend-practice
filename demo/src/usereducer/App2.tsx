import { useReducer } from "react";

type Player = {
  id: number;
  name: string;
  score: number;
};

type Action =| { type: "INCREASE"; id: number };

const initialScore: Player[] = [
  { id: 1, name: "John", score: 0 },
  { id: 2, name: "Sally", score: 0 },
];

const reducer = (state: Player[], action: Action): Player[] => {
  switch (action.type) {
    case "INCREASE":
      return state.map((player) =>
        player.id === action.id
          ? { ...player, score: player.score + 1 }
          : player
      );
    default:
      return state;
  }
};

function App2() {
  const [score, dispatch] = useReducer(reducer, initialScore);

  const handleIncrease = (player: Player) => {
    dispatch({ type: "INCREASE", id: player.id });
  };

  return (
    <>
      {score.map((player) => (
        <div key={player.id}>
          <label>
            <input
              type="button"
              value={player.name}
              onClick={() => handleIncrease(player)}
            />
            {" "}
            {player.score}
          </label>
        </div>
      ))}
    </>
  );
}

export default App2;
