import React from "react";
import { Link } from "react-router-dom";
import '../styles/footer.scss';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <h2>📚 BookStore</h2>
                <p>Your go-to place for timeless classics and modern reads.</p>

                <ul className="footer-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/books">Books</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>

                <p className="footer-copy">
                    © {new Date().getFullYear()} BookStore. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
