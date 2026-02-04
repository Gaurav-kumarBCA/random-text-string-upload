import React, { useState, useEffect, useCallback } from "react";

function App() {
  // 1️⃣ State to store string length
  const [length, setLength] = useState(8);

  // 2️⃣ State to store generated random string
  const [randomString, setRandomString] = useState("");

  // 3️⃣ useCallback to generate random string
  const generateRandomString = useCallback(() => {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      result += characters[randomIndex];
    }

    setRandomString(result);
  }, [length]);

  // 4️⃣ useEffect to generate string on load & when length changes
  useEffect(() => {
    generateRandomString();
  }, [generateRandomString]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Random String Generator</h2>

      <p>
        <strong>Generated String:</strong> {randomString}
      </p>

      <label>
        Length:
        <input
          type="number"
          value={length}
          min="1"
          onChange={(e) => setLength(Number(e.target.value))}
          style={{ marginLeft: "10px" }}
        />
      </label>

      <br /><br />

      <button onClick={generateRandomString}>
        Generate New String
      </button>
    </div>
  );
}

export default App;