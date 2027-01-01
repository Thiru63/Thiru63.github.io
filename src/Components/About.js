import React from "react";
import { FaDownload, FaBriefcase, FaGraduationCap, FaCertificate } from "react-icons/fa";
import pdf from "../Thirumalai-E-Resume.pdf";
import Thiru from "../images/Thirumalai-lw.jpg";

const RESUME_DRIVE_URL =
  "https://drive.google.com/file/d/1KRzvSTV18CtNyxchBJWofuRc3yZdQXQo/view?usp=sharing";

const About = () => {
  const handleResumeClick = () => {
    window.open(RESUME_DRIVE_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="about section" id="about">
      <div className="AboutPage">
        <div>
          <img
            src={Thiru}
            style={{ width: "50%", borderRadius: "20px" }}
            alt="Thirumalai E"
          />
        </div>
        <div className="AboutText" id="user-detail-intro">
          <h1 className="AboutTextHeading main-title">About Me</h1>
          <p>
            Hi, I'm <b>Thirumalai E</b> from Kallakurichi, Tamil Nadu, India. I'm
            a <b>Product Engineer &amp; Full-Stack Developer</b> with{" "}
            <b>3+ years of software engineering experience</b> building end-to-end,
            cloud-deployed, AI-powered, and multi-tenant SaaS products.
            <br />
            <br />
            I started my career in <b>accounting</b> before transitioning into
            backend and full-stack engineering — a path that helps me translate
            real-world business workflows into clean, scalable software. I'm
            currently <b>open to work</b> (On-site, Hybrid, or Remote).
            <br />
            <br />
            <a
              href={pdf}
              id="resume-link-2"
              target="_blank"
              rel="noopener noreferrer"
              className="homeResumeBtn"
              onClick={handleResumeClick}
              download="Thirumalai-E-Resume.pdf"
            >
              Resume <FaDownload />
            </a>
          </p>
        </div>
      </div>

      <div className="careerContainer">
        <h2 className="careerHeading">
          <FaBriefcase /> Experience
        </h2>
        <div className="careerGrid">
          <div className="careerCard">
            <h3>Software Engineer</h3>
            <h4>Indo Global Holidaz · Full-time</h4>
            <p className="careerMeta">Jan 2026 – Oct 2026 · New Delhi, India</p>
            <ul>
              <li>
                Built a multi-tenant Travel SaaS platform using NestJS, Next.js,
                PostgreSQL, and Node.js with tenant isolation and RBAC.
              </li>
              <li>
                Developed core modules including CRM, Lead &amp; Customer
                Management, Itinerary Builder, Quotation, and Booking Operations.
              </li>
              <li>
                Designed PostgreSQL schemas, indexing, REST APIs, and
                third-party integrations (email, notifications, payment gateways,
                travel APIs).
              </li>
            </ul>
          </div>

          <div className="careerCard">
            <h3>Full Stack Developer</h3>
            <h4>Freelance · PG Management SaaS</h4>
            <p className="careerMeta">Apr 2025 – Dec 2025 · Remote</p>
            <ul>
              <li>
                Independently built an end-to-end PG Management SaaS covering
                property, room, tenant onboarding, rent/utility dues, and
                complaint-tracking workflows.
              </li>
              <li>
                Packaged the application into a standalone Windows executable
                (.exe) installer for local system installation and offline-friendly
                operations.
              </li>
              <li>
                Containerized and deployed the live production environment using
                Docker and AWS with role-based admin and tenant views.
              </li>
            </ul>
          </div>

          <div className="careerCard">
            <h3>Back End Developer</h3>
            <h4>Ecfile Solutions · Full-time</h4>
            <p className="careerMeta">Jun 2023 – Apr 2025 · Chennai, India</p>
            <ul>
              <li>
                Developed and maintained secure, scalable RESTful APIs using
                Node.js and server-side JavaScript.
              </li>
              <li>
                Designed and optimized relational database structures for faster
                data retrieval and system efficiency.
              </li>
              <li>
                Delivered backend features and adopted modern best practices to
                improve code quality and performance.
              </li>
            </ul>
          </div>

          <div className="careerCard">
            <h3>Accountant</h3>
            <h4>Sendhoor Coffee · Full-time</h4>
            <p className="careerMeta">Jul 2020 – Mar 2023 · Bengaluru, India</p>
            <ul>
              <li>
                Managed monthly, quarterly, and annual financial statements,
                general ledger, and corporate tax compliance (zero penalties).
              </li>
              <li>
                Reconciled AP/AR and bank statements, eliminating a 5% cash flow
                tracking variance.
              </li>
              <li>
                Automated data entry pipelines, reducing weekly spreadsheet
                processing time by 15 hours.
              </li>
            </ul>
          </div>
        </div>

        <h2 className="careerHeading">
          <FaGraduationCap /> Education
        </h2>
        <div className="careerGrid">
          <div className="careerCard">
            <h3>B.Sc. in Computer Science</h3>
            <h4>Alagappa University, Karaikudi</h4>
            <p className="careerMeta">Jun 2021 – Mar 2024 · Grade: 74%</p>
          </div>
          <div className="careerCard">
            <h3>Full Stack Web Development</h3>
            <h4>Masai</h4>
            <p className="careerMeta">Jan 2023 – Feb 2024 · IT &amp; MERN Stack</p>
          </div>
        </div>

        <h2 className="careerHeading">
          <FaCertificate /> Certifications
        </h2>
        <div className="careerGrid">
          <div className="careerCard">
            <h3>Masai (Full Stack) &amp; Edureka (Java Full Stack)</h3>
            <h4>Verified Technical Certifications</h4>
            <p className="careerMeta">Full Stack Web Development · Java Full Stack</p>
            <a
              className="careerLink"
              href="https://drive.google.com/file/d/1ZAbcV4dH9bAiLCpJTywVavdIQ37Ajuks/view"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Certifications
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
