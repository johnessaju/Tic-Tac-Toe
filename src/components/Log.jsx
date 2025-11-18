export default function Log({ gameTurns }) {
  return (
    <ol id="log">
      {gameTurns.map((gameTurn) => (
        <li key={`${gameTurn.square.row}${gameTurn.square.col}`}>
          {gameTurn.player} Selected {gameTurn.square.row},{' '}
          {gameTurn.square.col}
        </li>
      ))}
    </ol>
  );
}
