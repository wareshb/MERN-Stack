import { Link } from 'react-router-dom';
import { useTheme } from './context/ThemeContext.jsx';
import { useCart } from './context/CartContext.jsx';
import CartSidebar from './components/CartSidebar';

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { cartCount } = useCart();

  return (
    <>
      <nav className={`navbar navbar-expand-lg sticky-top shadow-sm ${isDarkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-white'}`}>
        <div className="container">
          {/* Logo / Brand Name */}
          <Link className="navbar-brand fw-bold" to="/">
            MERN <span className="text-warning">Stack</span>
          </Link>

          {/* Hamburger Menu for Mobile */}
          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <Link className="nav-link px-3" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link px-3" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link px-3" to="/products1">Products 1</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link px-3" to="/products2">Products 2</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link px-3" to="/products3">Products 3</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link px-3" to="/contact">Contact</Link>
              </li>

              <div className="d-flex align-items-center ms-lg-3 mt-3 mt-lg-0">
                {/* Theme Toggle */}
                <button className="btn btn-link text-decoration-none p-2" onClick={toggleTheme}>
                  <i className={`bi ${isDarkMode ? 'bi-sun-fill text-warning' : 'bi-moon-stars-fill text-primary'} fs-5`}></i>
                </button>

                {/* Cart Trigger */}
                <button className="btn btn-link text-decoration-none p-2 position-relative" data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas">
                  <i className={`bi bi-cart3 fs-5 ${isDarkMode ? 'text-white' : 'text-dark'}`}></i>
                  {cartCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.6rem' }}>
                      {cartCount}
                    </span>
                  )}
                </button>

                <Link to="/signup" className="btn btn-outline-warning btn-sm ms-3 px-4 rounded-pill fw-bold shadow-sm">Signup</Link>
                <Link to="/login" className="btn btn-warning btn-sm ms-2 px-4 rounded-pill fw-bold text-dark shadow-sm">Login</Link>
              </div>
            </ul>
          </div>
        </div>
      </nav>
      <CartSidebar />
    </>
  );
};

export default Navbar;