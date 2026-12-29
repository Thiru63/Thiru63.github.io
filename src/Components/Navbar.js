import React, { useEffect, useState } from "react";
import { FaDownload } from "react-icons/fa";
import Logo from "../images/logo.png";
import pdf from "../Thirumalai-E-Resume.pdf";

const RESUME_DRIVE_URL =
  "https://drive.google.com/file/d/1KRzvSTV18CtNyxchBJWofuRc3yZdQXQo/view?usp=sharing";

const Nav = () => {
  const [navbarblur, setNavbarblur] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const scrollHandler = () => {
      setNavbarblur(window.scrollY >= 20);
    };
    window.addEventListener("scroll", scrollHandler, { passive: true });
    scrollHandler();
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const hideMenu = () => setMenuOpen(false);

  const handleResumeClick = () => {
    window.open(RESUME_DRIVE_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <nav id="nav-menu" className={navbarblur ? "Navbar blur" : "Navbar"}>
      <a href="#home" title="Back to top" className="Logo" onClick={hideMenu}>
        <img src={Logo} alt="Thiru logo" />
      </a>

      <button
        type="button"
        className="Hamburger"
        onClick={toggleMenu}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
      >
        <span className={menuOpen ? "bar barOne" : "bar"}></span>
        <span className={menuOpen ? "bar barTwo" : "bar"}></span>
        <span className={menuOpen ? "bar barThree" : "bar"}></span>
      </button>

      {menuOpen && (
        <div
          className="navBackdrop"
          onClick={hideMenu}
          aria-hidden="true"
        />
      )}

      <ul
        id="primary-navigation"
        className={menuOpen ? "NavbarLinks showNavbar" : "NavbarLinks"}
      >
        <li onClick={hideMenu}>
          <a href="#home" className="nav-link home">
            Home
          </a>
        </li>
        <li onClick={hideMenu}>
          <a href="#about" className="nav-link about">
            About
          </a>
        </li>
        <li onClick={hideMenu}>
          <a href="#skills" className="nav-link skills">
            Skills
          </a>
        </li>
        <li onClick={hideMenu}>
          <a href="#projects" className="nav-link projects">
            Projects
          </a>
        </li>
        <li onClick={hideMenu}>
          <a href="#contact" className="nav-link contact">
            Contact
          </a>
        </li>
        <li onClick={hideMenu}>
          <a
            href={pdf}
            id="resume-link-1"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link resume navResumeLink"
            onClick={handleResumeClick}
            download="Thirumalai-E-Resume.pdf"
          >
            Resume <FaDownload />
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
