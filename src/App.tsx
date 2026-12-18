import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import Login from "./pages/Login";
import "./App.css";

function App() {
    return (
        <HashRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/tasks" element={
                    <ProtectedRoute>
                        <Tasks />
                    </ProtectedRoute>
                } />

                <Route path="/login" element={<Login />} />
            </Routes>
        </HashRouter>
    );
}

export default App;