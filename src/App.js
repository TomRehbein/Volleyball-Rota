import { BrowserRouter, Routes, Route } from "react-router";
import "./App.css";
import Layout from "./routes/Layout";
import Animation from "./routes/Animation";
import Court from "./routes/Court";
import Quiz from "./routes/Quiz";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Animation />} />
                    <Route path="animation" element={<Animation />} />
                    <Route path="Court" element={<Court />} />
                    <Route path="Quiz" element={<Quiz />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
