import React, { useState } from "react";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Info from "./components/Info/Info";
import Title from "./components/Title/Title";

function App() {
  const [color, setColor] = useState("orange");

  return (
    <div>
      <Header setColor={setColor} />
      <Title />
      <main
        style={{
          backgroundColor: color,
          minHeight: "180px",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <Info />
        <h2 style={{ marginTop: "20px", color: "#8e2828ff" }}>
          Tanlangan rang: <span style={{ textTransform: "capitalize" }}>{color}</span>
        </h2>
      </main>
      <Footer />
    </div>
  );
}

export default App;
