import { BrowserRouter, Routes, Route } from "react-router";
import "./App.css";
import Animation from "./routes/Animation";
import Board from "./routes/Board";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<h2>Welcome to the Volleyball Rota App!</h2>}
        />
        <Route path="/animation" element={<Animation />} />
        <Route path="/board" element={<Board />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
