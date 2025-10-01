import { useState } from "react";

const useTictochooks = () => {
  const createBoard = (size) => Array(size).fill(null);
  const [board, setBoard] = useState(createBoard(9));
  const [isXNext, setIsXNext] = useState(true);

  const hdlSelectBoard = (e) => {
    const value = e.target.value;
    let newSize;
    if (value === "3") {
      newSize = 9;
    }
    if (value === "4") {
      newSize = 16;
    }
    if (value === "5") {
      newSize = 25;
    }
    setBoard(createBoard(newSize));
    return newSize;
  };

  const getWinningPatterns = (side) => {
    const patterns = [];

    // Rows
    for (let r = 0; r < side; r++) {
      const row = [];
      for (let c = 0; c < side; c++) {
        row.push(r * side + c);
      }
      patterns.push(row);
    }

    // Columns
    for (let c = 0; c < side; c++) {
      const col = [];
      for (let r = 0; r < side; r++) {
        col.push(r * side + c);
      }
      patterns.push(col);
    }

    // Main diagonal
    const mainDiagonal = [];
    for (let i = 0; i < side; i++) {
      mainDiagonal.push(i * side + i);
    }
    patterns.push(mainDiagonal);

    // Anti-diagonal
    const antiDiagonal = [];
    for (let i = 0; i < side; i++) {
      antiDiagonal.push(i * side + (side - i - 1));
    }
    patterns.push(antiDiagonal);

    return patterns;
  };

  const calculateWinner = (currentBoard) => {
    const side = Math.sqrt(currentBoard.length);
    const patterns = getWinningPatterns(side);

    for (let i = 0; i < patterns.length; i++) {
      const [first, ...rest] = patterns[i];
      if (
        currentBoard[first] &&
        rest.every((index) => currentBoard[index] === currentBoard[first])
      ) {
        return currentBoard[first];
      }
    }

    return null;
  };

  const handleClick = (index) => {
    const winner = calculateWinner(board);
    if (winner || board[index]) return;
    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };
  const getStatusMessage = () => {
    const winner = calculateWinner(board);
    if (winner) {
      return `Player ${winner} wins`;
    }
    if (!board.includes(null)) {
      return "It is a draw";
    }
    return `Player ${isXNext ? "X" : "O"} turn`;
  };
  const resetGame = () => {
    setBoard(createBoard(board.length));
    setIsXNext(true);
  };

  return {
    hdlSelectBoard,
    board,
    handleClick,
    calculateWinner,
    getStatusMessage,
    resetGame,
  };
};

export default useTictochooks;
