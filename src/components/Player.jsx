import { useState } from 'react';

export default function Player({
  initialName,
  symbol,
  isActive,
  playerNameChange
}) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);

  let editablePlayerName = <span className="player-name">{playerName}</span>;

  const handleEditClick = () => {
    setIsEditing((prev) => !prev);
    if (isEditing) {
      playerNameChange(symbol, playerName);
    }
  };

  const handleChange = (e) => {
    setPlayerName(e.target.value);
  };

  if (isEditing) {
    editablePlayerName = (
      <input
        type="text"
        className="player-name"
        value={playerName}
        onChange={handleChange}
      />
    );
  }

  return (
    <li className={isActive ? 'active' : ''}>
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>
   
    </li>
  );
}
