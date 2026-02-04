import { useEffect, useState } from "react";
import "./App.css";

const data = [null, null, null, null, null, null, null, null, null];

function App() {
  const [board, setBoard] = useState(data);
  const [tie, setTie] = useState(false);

  const [XTurn, setXTurn] = useState(true);
  const [winner, setWinner] = useState(null);

  const wiinningScenes = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [6, 7, 8],
    [2, 5, 8],
    [2, 4, 6],
    [1, 4, 7],
    [3, 4, 5],
  ];

  function getPlayerIndexes(board, player) {
    return board
      .map((item, index) => (item === player ? index : null))
      .filter((index) => index !== null);
  }

  function predictNextOMove(board, winningScenes) {
    const oIndexes = getPlayerIndexes(board, "O");
    const xIndexes = getPlayerIndexes(board, "X");

    // 1️⃣ Try to WIN
    for (let scene of winningScenes) {
      const oMatch = scene.filter((i) => oIndexes.includes(i));
      const empty = scene.find((i) => board[i] === null);

      if (oMatch.length === 2 && empty !== undefined) {
        return empty;
      }
    }

    // 2️⃣ Try to BLOCK X
    for (let scene of winningScenes) {
      const xMatch = scene.filter((i) => xIndexes.includes(i));
      const empty = scene.find((i) => board[i] === null);

      if (xMatch.length === 2 && empty !== undefined) {
        return empty;
      }
    }

    // 3️⃣ Pick first empty cell
    return board.findIndex((cell) => cell === null);
  }

  const checkWinner = (liveBoard) => {
    return wiinningScenes.map((item, index) => {
      if (
        liveBoard[item[0]] &&
        liveBoard[item[1]] === liveBoard[item[0]] &&
        liveBoard[item[2]] === liveBoard[item[0]]
      ) {
        return true;
      }
      return false;
    });
  };

  useEffect(() => {
    if (!XTurn) {
      const nextMove = predictNextOMove(board, wiinningScenes);
      handleClick(nextMove);
    }
  }, [XTurn]);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const turn = XTurn ? "X" : "O";

    const tempBoard = [...board];

    tempBoard[index] = turn;

    setBoard(tempBoard);

    const win = checkWinner(tempBoard).includes(true);

    if (win) {
      setWinner(turn);
      // setBoard(data);
    }

    if (!board.includes(null) && !win) {
      setTie(true);
    }

    setXTurn(!XTurn);
  };

  return (
    <div className="App p-20 flex flex-center justify-center flex-col gap-4">
      <p>
        {tie
          ? "Tied"
          : winner
            ? winner + ` Player won`
            : `Player ${XTurn ? "X" : "O"} Turn`}
      </p>
      <div className="grid grid-cols-[5rem_5rem_5rem] m-auto">
        {board.map((item, index) => {
          return (
            <div
              key={index}
              className="border border-solid h-[5rem] flex items-center justify-center cursor-pointer"
              onClick={() => handleClick(index)}
            >
              {item ?? ""}
            </div>
          );
        })}
      </div>
      {(board.includes("X") || board.includes("O")) && (
        <button
          onClick={() => {
            setBoard(data);
            setWinner(false);
            setTie(false);
            setXTurn(true)
          }}
        >
          Reset
        </button>
      )}
    </div>
  );
}

export default App;
