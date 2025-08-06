import { Outlet, Link } from "react-router";
import "./Layout.css";

function Layout() {
    return (
        <div className="Layout">
            <nav>
                <ul>
                    {/* <li>
            <Link to="/">Home</Link>
          </li> */}
                    <li>
                        <Link to="/animation">Animation</Link>
                    </li>
                    <li>
                        <Link to="/Court">Court</Link>
                    </li>
                    <li>
                        <Link to="/Quiz">Quiz</Link>
                    </li>
                </ul>
            </nav>

            <main>
                <Outlet />
            </main>

            <footer>
                <p>&copy; 2025 Volleyball Rota App</p>
            </footer>
        </div>
    );
}

export default Layout;
