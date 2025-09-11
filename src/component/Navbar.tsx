import React from "react";
import { Link } from "react-router-dom";
import '../styles/navbar.scss'

const Navbar: React.FC = () => {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <Link to="/">📚 BookStore</Link>
            </div>

            <ul className="navbar-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/books">Books</Link></li>
                <li><Link to="/favrouite">Favorites</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>

            <div className="navbar-auth">
                <Link to="/login" className="login-btn">Login</Link>
                <Link to="/signup" className="signup-btn">Sign Up</Link>
            </div>
        </nav>
    );
};

export default Navbar;
