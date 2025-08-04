import { BrowserRouter, Routes, Route } from "react-router";
import "./App.css";
import Layout from "./routes/Layout";
import Animation from "./routes/Animation";
import Court from "./routes/Court";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Animation />} />
                    <Route path="animation" element={<Animation />} />
                    <Route path="Court" element={<Court />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
