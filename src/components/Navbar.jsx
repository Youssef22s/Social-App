import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate, Outlet } from "react-router-dom";
import { FiLogOut, FiLogIn, FiUserPlus, FiUser, FiHome } from "react-icons/fi";
import Button from "../components/Button";

export default function Navbar() {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <nav
        className="navbar navbar-expand-lg fixed-top"
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          transition: "all 0.3s ease",
        }}
      >
        <div className="container py-1">
          <Link
            className="navbar-brand text-white fw-bold"
            to="/home"
            style={{ letterSpacing: "0.5px" }}
          >
            SocialApp
          </Link>

          <ul className="navbar-nav mx-auto me-2 mb-lg-0">
            {token && (
              <div className="d-flex px-5 gap-2">
                {token && (
                  <>
                    <div className="nav-item">
                      <Link
                        className="nav-link text-white d-flex align-items-center gap-1"
                        to="/home"
                      >
                        <FiHome size={16} />
                        Home
                      </Link>
                    </div>
                    <div className="nav-item">
                      <Link
                        className="nav-link text-white d-flex align-items-center gap-1"
                        to="/profile"
                      >
                        <FiUser size={16} />
                        Profile
                      </Link>
                    </div>
                  </>
                )}
              </div>
            )}
          </ul>

          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {token ? (
              <li className="nav-item">
                <Button onClick={handleLogout} variant="danger">
                  <FiLogOut size={16} />
                  Logout
                </Button>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link
                    className="nav-link text-white d-flex align-items-center gap-1 me-2"
                    to="/"
                  >
                    <FiLogIn size={16} />
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="btn btn-light btn-sm d-flex align-items-center mt-1 gap-1"
                    to="/register"
                  >
                    <FiUserPlus size={16} />
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </nav>
      <div>
        <Outlet />
      </div>
    </>
  );
}
