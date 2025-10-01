import React from "react";
import useTictochooks from "../hooks/Tic-tac-hooks";

function TicTacToe() {
  const { hdlSelectBoard, board, resetGame, getStatusMessage, handleClick } =
    useTictochooks();
  console.log(board.length);
  return (
    <div
      className="text-center my-0 mx-auto p-[20px]"
      style={{
        maxWidth: `${Math.sqrt(board.length) * 110}px`,
      }}
    >
      <h1 className="text-3xl text-amber-300 mb-5">TIC-TAC</h1>
      <div className="flex justify-between mb-3">
        <label>Please select your board size</label>
        <select onChange={hdlSelectBoard}>
          <option value={""} disabled={true}>
            Select board size
          </option>
          <option value={"3"}>3X3</option>
          <option value={"4"}>4X4</option>
          <option value={"5"}>5X5</option>
        </select>
      </div>
      <div className="flex justify-between mb-5">
        {getStatusMessage()}
        <button
          className="py-4 px-4 border rounded-2xl cursor-pointer hover:bg-[#f0f0f0]"
          onClick={resetGame}
        >
          Reset Game
        </button>
      </div>
      <div
        className="grid gap-1 justify-center"
        style={{
          gridTemplateColumns: `repeat(${Math.sqrt(board.length)}, 100px)`,
        }}
      >
        {board.map((b, index) => {
          return (
            <button
              className="w-[100px] h-[100px] text-[36px] border-1 border-[#CCCCCC] cursor-pointer hover:bg-[#f0f0f0]"
              key={index}
              onClick={() => handleClick(index)}
              disabled={b !== null}
            >
              {b}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default TicTacToe;
