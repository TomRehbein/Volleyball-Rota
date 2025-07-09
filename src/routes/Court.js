import React, { useState, useEffect, useRef, useCallback } from "react";
import "./Court.css"; // Assuming you have a CSS file for styling

// TODO:
// 1. volleyball-court styles does not work for small phones (80vw and 70vh)
// 2. moving dots on the phone does not work
// 3. add another div around the court background, where the dots and ball can move around
// 4. add by default all standard players to each team (2xS, 2xOH, 2xMB, 2xLib, 1xDia) and give them the color from the colorMap
// 5. remove add player button

const VolleyballCourt = () => {
  const [players, setPlayers] = useState([]);
  const [ballPosition, setBallPosition] = useState({ x: 200, y: 300 });
  const [isFullCourt, setIsFullCourt] = useState(true);
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [nextPlayerId, setNextPlayerId] = useState(1);
  const courtRef = useRef(null);

  // const colorMap = {
  //   S: "red",
  //   OH: "blue",
  //   MB: "green",
  //   Lib: "black",
  //   Dia: "yellow",
  // };

  const colors = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#96CEB4",
    "#FFEAA7",
    "#DDA0DD",
    "#98D8C8",
    "#F7DC6F",
  ];

  const handleMouseDown = (e, item, type) => {
    e.preventDefault();
    // const rect = courtRef.current.getBoundingClientRect();
    const elementRect = e.currentTarget.getBoundingClientRect();

    setDraggedItem({ ...item, type });
    setDragOffset({
      x: e.clientX - elementRect.left - elementRect.width / 2,
      y: e.clientY - elementRect.top - elementRect.height / 2,
    });
  };

  const handleMouseMove = useCallback(
    (e) => {
      if (!draggedItem || !courtRef.current) return;

      const rect = courtRef.current.getBoundingClientRect();
      const newX = e.clientX - rect.left - dragOffset.x;
      const newY = e.clientY - rect.top - dragOffset.y;

      // Constrain to court bounds
      const courtWidth = 270;
      const courtHeight = isFullCourt ? 540 : 270;
      const dotSize = 40;

      const constrainedX = Math.max(
        dotSize / 2,
        Math.min(courtWidth - dotSize / 2, newX)
      );
      const constrainedY = Math.max(
        dotSize / 2,
        Math.min(courtHeight - dotSize / 2, newY)
      );

      if (draggedItem.type === "ball") {
        setBallPosition({ x: constrainedX, y: constrainedY });
      } else if (draggedItem.type === "player") {
        setPlayers((prev) =>
          prev.map((p) =>
            p.id === draggedItem.id
              ? { ...p, x: constrainedX, y: constrainedY }
              : p
          )
        );
      }
    },
    [draggedItem, dragOffset, isFullCourt]
  );

  const handleMouseUp = useCallback(() => {
    setDraggedItem(null);
    setDragOffset({ x: 0, y: 0 });
  }, []);

  const addPlayer = () => {
    const newPlayer = {
      id: nextPlayerId,
      x: 100 + ((nextPlayerId * 30) % 150),
      y: 100 + ((nextPlayerId * 40) % 200),
      number: nextPlayerId,
      color: colors[(nextPlayerId - 1) % colors.length],
      text: `P${nextPlayerId}`,
    };
    setPlayers([...players, newPlayer]);
    setNextPlayerId(nextPlayerId + 1);
  };

  const removePlayer = (playerId) => {
    setPlayers(players.filter((p) => p.id !== playerId));
  };

  const updatePlayerText = (playerId, newText) => {
    setPlayers((prev) =>
      prev.map((p) => (p.id === playerId ? { ...p, text: newText } : p))
    );
  };

  const updatePlayerColor = (playerId, newColor) => {
    setPlayers((prev) =>
      prev.map((p) => (p.id === playerId ? { ...p, color: newColor } : p))
    );
  };

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  return (
    <div>
      <div className="court-header">
        <h1 className="court-title">Volleyball Court</h1>
        <div className="court-controls">
          <button onClick={addPlayer} className="btn btn-primary">
            Add Player
          </button>
          <button
            onClick={() => setIsFullCourt(!isFullCourt)}
            className="btn btn-secondary"
          >
            {isFullCourt ? "Half Court" : "Full Court"}
          </button>
        </div>
      </div>

      <div className="court-main">
        <div className="court-container">
          <div
            className={`court-background ${
              isFullCourt
                ? "full-court full-court-background"
                : "half-court half-court-background"
            }`}
          >
            <div
              ref={courtRef}
              className={`volleyball-court ${
                isFullCourt ? "full-court" : "half-court"
              } ${draggedItem ? "dragging" : ""}`}
            >
              {/* Court lines */}
              <div
                className={`court-center-line ${
                  isFullCourt ? "full-court" : "half-court"
                }`}
              />

              {/* Attack lines */}
              <div
                className={`court-attack-line attack-line-1 ${
                  isFullCourt ? "full-court" : "half-court"
                }`}
              />

              {isFullCourt && (
                <div className="court-attack-line attack-line-2" />
              )}

              {/* Net */}
              <div
                className={`court-net ${
                  isFullCourt ? "full-court" : "half-court"
                }`}
              />

              {/* Ball */}
              <div
                className="ball-dot"
                style={{
                  left: `${ballPosition.x - 15}px`,
                  top: `${ballPosition.y - 15}px`,
                }}
                onMouseDown={(e) =>
                  handleMouseDown(e, { type: "ball" }, "ball")
                }
              >
                ⚪
              </div>

              {/* Players */}
              {players.map((player) => (
                <div
                  key={player.id}
                  className="player-dot"
                  style={{
                    left: `${player.x - 20}px`,
                    top: `${player.y - 20}px`,
                    backgroundColor: player.color,
                  }}
                  onMouseDown={(e) => handleMouseDown(e, player, "player")}
                >
                  {player.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Player controls */}
        <div className="player-controls">
          <h3 className="player-controls-title">Players</h3>
          {players.length === 0 ? (
            <p className="no-players-message">
              No players yet. Click "Add Player" to start!
            </p>
          ) : (
            players.map((player) => (
              <div key={player.id} className="player-control-item">
                <div className="player-control-header">
                  <div
                    className="player-preview"
                    style={{ backgroundColor: player.color }}
                  >
                    {player.text}
                  </div>
                  <span className="player-label">Player {player.number}</span>
                  <button
                    onClick={() => removePlayer(player.id)}
                    className="btn btn-danger btn-small"
                  >
                    Remove
                  </button>
                </div>
                <div className="player-control-inputs">
                  <input
                    type="text"
                    value={player.text}
                    onChange={(e) =>
                      updatePlayerText(player.id, e.target.value)
                    }
                    className="player-text-input"
                    placeholder="Player text"
                  />
                  <input
                    type="color"
                    value={player.color}
                    onChange={(e) =>
                      updatePlayerColor(player.id, e.target.value)
                    }
                    className="player-color-input"
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="court-instructions">
        <h3 className="instructions-title">Instructions</h3>
        <ul className="instructions-list">
          <li>Click and drag the yellow ball to move it around the court</li>
          <li>Click and drag player dots to position them on the court</li>
          <li>Use "Add Player" to create new players</li>
          <li>Customize player text and colors in the right panel</li>
          <li>Toggle between full court and half court view</li>
        </ul>
      </div>
    </div>
  );
};

export default VolleyballCourt;
