export default function GameBoard({ onSelectSquare, gameBoard }) {
 

  // function handleSelectSquare(row, col) {
  //   setGameBoard((prevGameBoard) => {
  //     const newGameBoard = prevGameBoard.map((square) => [...square]);
  //     if (!newGameBoard[row][col]) {
  //       newGameBoard[row][col] = activePlayerSymbol;
  //     }
  //     return newGameBoard;
  //   });
  //   if (!gameBoard[row][col]) handlePlayerChange();
  // }

  return (
    <ol id="game-board">
      {gameBoard.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button
                  onClick={() => {
                    onSelectSquare(rowIndex, colIndex);
                  }}
                  disabled={playerSymbol !== null}
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
