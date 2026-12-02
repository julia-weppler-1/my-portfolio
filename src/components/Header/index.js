import React, { useState } from "react";
import { Link } from "react-scroll";
import "./index.css";

const sections = ["home", "projects", "coursework", "resume"];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen((open) => !open);

  return (
    <div className="navbar-container">
      <div className="navbar-left"></div>
      <div className="navbar-right-menubar">
        {isMenuOpen ? (
          <div className="navbar-menu-options">
            <button onClick={toggleMenu} aria-label="Close menu">
              close
            </button>
            {sections.map((section) => (
              <Link
                key={section}
                onClick={toggleMenu}
                to={section}
                spy={true}
                smooth={true}
                duration={500}
              >
                {section}
              </Link>
            ))}
          </div>
        ) : (
          <button onClick={toggleMenu} aria-label="Open menu">
            menu
          </button>
        )}
      </div>
      <div className="navbar-right-options">
        {sections.map((section) => (
          <Link
            key={section}
            to={section}
            spy={true}
            smooth={true}
            duration={500}
          >
            {section}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Header;
