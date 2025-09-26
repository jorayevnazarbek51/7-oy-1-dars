import React from "react";

function Header({ setColor }) {
  const colors = [ "red", "blue", "orange", "black", ];

  return (
   <header
  style={{
    background: "linear-gradient(135deg, #9dffebff, #d48c8c)",
    textAlign: "center",
    padding: "30px 20px",
    
    }}
>
  <h1 style={{ margin: 0, fontSize: "32px", fontWeight: "bold", color: "#4b1d1d" }}>
    My App
  </h1>

  <div style={{ display: "flex", gap: "12px", marginTop: "15px", justifyContent: "center", flexWrap: "wrap" }}>
    {colors.map((color) => (
      <button
        key={color}
        onClick={() => setColor(color)}
        style={{
          padding: "12px 18px",
          borderRadius: "10px",
          backgroundColor: color,
          color: "#fff",
          border: "none",
          fontWeight: "600",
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
