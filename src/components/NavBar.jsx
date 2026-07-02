import { Link, useNavigate } from "react-router-dom";

export default function NavBar() {
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">
                    LinkFlow
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNavAltMarkup"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="navbarNavAltMarkup"
                >
                    <div className="navbar-nav">
                        <Link
                            className="nav-link"
                            to="/"
                        >
                            Home
                        </Link>

                        <Link
                            className="nav-link"
                            to="/dashboard"
                        >
                            Dashboard
                        </Link>

                        {token ? (
                            <button
                                className="nav-link btn btn-link"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        ) : (
                            <Link
                                className="nav-link"
                                to="/register"
                            >
                                Register
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}