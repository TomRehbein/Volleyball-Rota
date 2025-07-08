import React, { useState, useRef } from "react";

const VolleyballCourt = () => {
  const [players, setPlayers] = useState([]);
  const [ballPosition, setBallPosition] = useState({ x: 300, y: 200 });
  const [isFullCourt, setIsFullCourt] = useState(true);
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [nextPlayerId, setNextPlayerId] = useState(1);
  const courtRef = useRef(null);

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
    const rect = courtRef.current.getBoundingClientRect();
    const elementRect = e.currentTarget.getBoundingClientRect();

    setDraggedItem({ ...item, type });
    setDragOffset({
      x: e.clientX - elementRect.left - elementRect.width / 2,
      y: e.clientY - elementRect.top - elementRect.height / 2,
    });
  };

  const handleMouseMove = (e) => {
    if (!draggedItem || !courtRef.current) return;

    const rect = courtRef.current.getBoundingClientRect();
    const newX = e.clientX - rect.left - dragOffset.x;
    const newY = e.clientY - rect.top - dragOffset.y;

    // Constrain to court bounds
    const courtWidth = isFullCourt ? 540 : 270;
    const courtHeight = 270;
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
  };

  const handleMouseUp = () => {
    setDraggedItem(null);
    setDragOffset({ x: 0, y: 0 });
  };

  const addPlayer = () => {
    const newPlayer = {
      id: nextPlayerId,
      x: 100 + ((nextPlayerId * 30) % 200),
      y: 100 + ((nextPlayerId * 40) % 150),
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

  React.useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [draggedItem, dragOffset]);

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        padding: "20px",
        backgroundColor: "#f0f0f0",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
          backgroundColor: "white",
          padding: "15px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ margin: 0, color: "#333" }}>Volleyball Court</h1>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button
            onClick={addPlayer}
            style={{
              padding: "8px 16px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Add Player
          </button>
          <button
            onClick={() => setIsFullCourt(!isFullCourt)}
            style={{
              padding: "8px 16px",
              backgroundColor: "#2196F3",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            {isFullCourt ? "Half Court" : "Full Court"}
          </button>
        </div>
      </div>

      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ flex: 1 }}>
          <div
            ref={courtRef}
            style={{
              width: isFullCourt ? "540px" : "270px",
              height: "270px",
              backgroundColor: "#8B4513",
              border: "4px solid #654321",
              borderRadius: "8px",
              position: "relative",
              cursor: draggedItem ? "grabbing" : "default",
              transition: "width 0.3s ease",
            }}
          >
            {/* Court lines */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: isFullCourt ? "270px" : "0px",
                width: "2px",
                height: "100%",
                backgroundColor: "white",
                zIndex: 1,
              }}
            />

            {/* Attack lines */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: isFullCourt ? "180px" : "90px",
                width: "2px",
                height: "100%",
                backgroundColor: "white",
                opacity: 0.7,
                zIndex: 1,
              }}
            />

            {isFullCourt && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "360px",
                  width: "2px",
                  height: "100%",
                  backgroundColor: "white",
                  opacity: 0.7,
                  zIndex: 1,
                }}
              />
            )}

            {/* Net */}
            <div
              style={{
                position: "absolute",
                top: "-8px",
                left: isFullCourt ? "268px" : "-2px",
                width: "6px",
                height: "286px",
                backgroundColor: "#333",
                zIndex: 2,
                borderRadius: "3px",
              }}
            />

            {/* Ball */}
            <div
              style={{
                position: "absolute",
                left: `${ballPosition.x - 15}px`,
                top: `${ballPosition.y - 15}px`,
                width: "30px",
                height: "30px",
                backgroundColor: "#FFD700",
                borderRadius: "50%",
                border: "2px solid #FFA500",
                cursor: "grab",
                zIndex: 3,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                fontWeight: "bold",
              }}
              onMouseDown={(e) => handleMouseDown(e, { type: "ball" }, "ball")}
            >
              ⚪
            </div>

            {/* Players */}
            {players.map((player) => (
              <div
                key={player.id}
                style={{
                  position: "absolute",
                  left: `${player.x - 20}px`,
                  top: `${player.y - 20}px`,
                  width: "40px",
                  height: "40px",
                  backgroundColor: player.color,
                  borderRadius: "50%",
                  border: "2px solid #333",
                  cursor: "grab",
                  zIndex: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: "bold",
                  color: "white",
                  textShadow: "1px 1px 1px rgba(0,0,0,0.5)",
                }}
                onMouseDown={(e) => handleMouseDown(e, player, "player")}
              >
                {player.text}
              </div>
            ))}
          </div>
        </div>

        {/* Player controls */}
        <div
          style={{
            width: "300px",
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            maxHeight: "400px",
            overflowY: "auto",
          }}
        >
          <h3 style={{ margin: "0 0 15px 0", color: "#333" }}>Players</h3>
          {players.length === 0 ? (
            <p style={{ color: "#666", fontStyle: "italic" }}>
              No players yet. Click "Add Player" to start!
            </p>
          ) : (
            players.map((player) => (
              <div
                key={player.id}
                style={{
                  marginBottom: "15px",
                  padding: "10px",
                  backgroundColor: "#f9f9f9",
                  borderRadius: "4px",
                  border: "1px solid #ddd",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "8px",
                  }}
                >
                  <div
                    style={{
                      width: "30px",
                      height: "30px",
                      backgroundColor: player.color,
                      borderRadius: "50%",
                      border: "2px solid #333",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "12px",
                      fontWeight: "bold",
                      color: "white",
                      textShadow: "1px 1px 1px rgba(0,0,0,0.5)",
                    }}
                  >
                    {player.text}
                  </div>
                  <span style={{ fontWeight: "bold", color: "#333" }}>
                    Player {player.number}
                  </span>
                  <button
                    onClick={() => removePlayer(player.id)}
                    style={{
                      marginLeft: "auto",
                      padding: "4px 8px",
                      backgroundColor: "#f44336",
                      color: "white",
                      border: "none",
                      borderRadius: "3px",
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    Remove
                  </button>
                </div>
                <div
                  style={{ display: "flex", gap: "5px", marginBottom: "5px" }}
                >
                  <input
                    type="text"
                    value={player.text}
                    onChange={(e) =>
                      updatePlayerText(player.id, e.target.value)
                    }
                    style={{
                      flex: 1,
                      padding: "4px",
                      border: "1px solid #ccc",
                      borderRadius: "3px",
                      fontSize: "12px",
                    }}
                    placeholder="Player text"
                  />
                  <input
                    type="color"
                    value={player.color}
                    onChange={(e) =>
                      updatePlayerColor(player.id, e.target.value)
                    }
                    style={{
                      width: "40px",
                      height: "28px",
                      border: "1px solid #ccc",
                      borderRadius: "3px",
                      cursor: "pointer",
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "white",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>Instructions</h3>
        <ul style={{ margin: 0, paddingLeft: "20px", color: "#666" }}>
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
