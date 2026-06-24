import { useState, useCallback, useEffect } from "react";

function RandomString() {
  const [length, setLength] = useState(10);
  const [randomString, setRandomString] = useState("");

  const generateString = useCallback(() => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";

    for (let i = 0; i < length; i++) {
      result += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    setRandomString(result);
  }, [length]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  return (
    <div>
      <h1>Random String Generator</h1>

      <input
        type="number"
        value={length}
        onChange={(e) => setLength(e.target.value)}
      />

      <button onClick={generateString}>
        Generate
      </button>

      <h2>{randomString}</h2>
    </div>
  );
}

export default RandomString;