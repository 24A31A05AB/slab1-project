import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Translator from "./pages/Translator";
import RandomString from "./pages/RandomString";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "20px", display: "flex", gap: "20px" }}>
        <Link to="/">Translator</Link>
        <Link to="/random">Random String</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Translator />} />
        <Route path="/random" element={<RandomString />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;