import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

function Navbar() {
    const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
    const username = useAuthStore((state) => state.username);
    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();

    function handleLogout() {
    logout();
    navigate("/login", { replace: true });
}

    return (
        <nav>
            <h2>Task Manager</h2>

            <Link to="/">Home</Link>
            <Link to="/tasks">Tasks</Link>

            {isLoggedIn ? (
                <>
                    <span>Welcome, {username}</span>
                    <button onClick={handleLogout}>Logout</button>
                </>
            ) : (
                <Link to="/login">Login</Link>
            )}
        </nav>
    );
}

export default Navbar;