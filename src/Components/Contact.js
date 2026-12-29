import React from "react";
import { FaGithub, FaPhone, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact-section" aria-label="Contact information">
      <div style={{ textAlign: "center" }}>
        <h1 className="projectHeading" style={{ marginTop: "40px", paddingBottom: "20px" }}>
          <b>Contact</b>
        </h1>
      </div>
      <div id="contact">
        <div className="contactCard" id="contact-email">
          <h2>
            <FaEnvelope />
          </h2>
          <h2>Gmail</h2>
          <h3>thirumalaie.murugan@gmail.com</h3>
          <a className="projectbtn contactBtn" href="mailto:thirumalaie.murugan@gmail.com">
            Mail me
          </a>
        </div>
        <div className="contactCard" id="contact-linkedin">
          <h2>
            <FaLinkedin />
          </h2>
          <h2>LinkedIn</h2>
          <h3>linkedin.com/in/thiru63</h3>
          <a
            className="projectbtn contactBtn"
            href="https://www.linkedin.com/in/thiru63/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect
          </a>
        </div>
        <div className="contactCard" id="contact-phone">
          <h2>
            <FaPhone />
          </h2>
          <h2>Phone</h2>
          <h3>+91 6382176848</h3>
          <a className="projectbtn contactBtn" href="tel:+916382176848">
            Call
          </a>
        </div>
        <div className="contactCard" id="contact-github">
          <h2>
            <FaGithub />
          </h2>
          <h2>GitHub</h2>
          <h3>github.com/Thiru63</h3>
          <a
            className="projectbtn contactBtn"
            href="https://github.com/Thiru63"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
