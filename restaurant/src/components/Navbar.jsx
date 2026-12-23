import {
    Link,
    Outlet,
    useNavigate
} from "react-router-dom";

const Navbar = () => {

    const navigate = useNavigate();

    const token =
        localStorage.getItem("token");

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (
        <>
            <nav className="navbar">

                <div className="navbar-logo">

                    🍔 AkrGo

                    <p className="logo-text">
                        Order. Eat. Go
                    </p>

                </div>

                <div className="navbar-links">

                    {token && (
                        <>
                            <Link to="/">
                                Dashboard
                            </Link>

                            <Link to="/menu">
                                🍽️ Menu
                            </Link>

                            <span>
                                Restaurant
                            </span>

                            <Link to="/orders">
                                Orders
                            </Link>

                            <span>
                                Hi, {user?.name}
                            </span>

                            <button
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    )}

                    {!token && (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/register">Register restaurant</Link>
                        </>
                    )}

                </div>

            </nav>

            <Outlet />
        </>
    );
};

export default Navbar;