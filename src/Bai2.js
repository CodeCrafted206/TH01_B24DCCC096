import React, { useState } from "react";

function ColorBox({ color }) {
  return (
    <div
      style={{
        width: "150px",
        height: "150px",
        border: "1px solid black",
        marginTop: "20px",
        backgroundColor: color,
      }}
    ></div>
  );
}

function Bai2() {
  const [color, setColor] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>Bài 2: Color Picker</h2>
      <button onClick={() => setColor("red")}>Đỏ</button>
      <button onClick={() => setColor("blue")}>Xanh</button>
      <button onClick={() => setColor("yellow")}>Vàng</button>
      <ColorBox color={color} />
    </div>
  );
}

export default Bai2;
