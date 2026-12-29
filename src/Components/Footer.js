import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { GrMail } from "react-icons/gr";
import logo2 from "../images/logo-2.png";

const Footer = () => {
  return (
    <footer>
      <div>
        <img src={logo2} alt="Thiru logo" />
      </div>
      <div className="footerLinks">
        <a
          href="https://github.com/Thiru63"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/thiru63/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>
        <a
          href="mailto:thirumalaie.murugan@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GrMail />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
