import React from "react";

function Header({ setColor }) {
  const colors = ["yellow", "red", "blue", "orange","green","brown","gray"];

  return (
    <header style={{ backgroundColor: "#ab5e5eff", padding: "20px" }}>
      <h1>Mening loyiham</h1>
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        {colors.map((color) => (
          <button
            key={color}
            onClick={() => setColor(color)}
            style={{
              padding: "8px 12px",
              borderRadius: "5px",
              backgroundColor: color,
              color: "#fff",
              fontWeight: "bold",
            }}
          >
            {color}
          </button>
        ))}
      </div>
    </header>
  );
}

export default Header;
