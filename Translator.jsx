import { useState } from "react";
import axios from "axios";

function Translator() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("es");
  const [translated, setTranslated] = useState("");

  const translateText = async () => {
    if (!text) {
      alert("Please enter some text");
      return;
    }

    try {
      const response = await axios.post(
        `https://free-google-translator.p.rapidapi.com/external-api/free-google-translator?from=en&to=${language}&query=${encodeURIComponent(
          text
        )}`,
        {
          translate: text,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-rapidapi-host":
              "free-google-translator.p.rapidapi.com",
            "x-rapidapi-key":
              "7164b64d46msh77c9770b42412d2p1df6bajsn6fee3b766486",
          },
        }
      );

      console.log(response.data);
      setTranslated(JSON.stringify(response.data));
    } catch (error) {
      console.error(error);
      alert("Translation failed!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Text Translator</h1>

      <textarea
        rows="5"
        cols="40"
        placeholder="Enter English text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br /><br />

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="es">Spanish</option>
        <option value="fr">French</option>
        <option value="hi">Hindi</option>
        <option value="te">Telugu</option>
      </select>

      <br /><br />

      <button onClick={translateText}>
        Translate
      </button>

      <h3>Translated Text:</h3>
      <p>{translated}</p>
    </div>
  );
}

export default Translator;