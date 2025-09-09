import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: 24, fontFamily: "ui-sans-serif, system-ui" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700 }}>Dashboard Widgets</h1>
      <p style={{ marginTop: 8, color: "#555" }}>Vite + React is running on port 5173.</p>
      <button
        onClick={() => setCount((c) => c + 1)}
        style={{
          marginTop: 16,
          padding: "8px 12px",
          borderRadius: 8,
          background: "#1f6feb",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Clicked {count} times
      </button>
    </div>
  );
}

export default App;
