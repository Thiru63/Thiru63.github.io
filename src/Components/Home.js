import React from "react";
import Lottie from "lottie-react";
import SpaceBoy from "../LottieFiles/SpaceBoy.json";
import Typed from "./Typed.js";
import { FaDownload } from "react-icons/fa";
import pdf from "../Thirumalai-E-Resume.pdf";

const RESUME_DRIVE_URL =
  "https://drive.google.com/file/d/1KRzvSTV18CtNyxchBJWofuRc3yZdQXQo/view?usp=sharing";

const Home = () => {
  const handleResumeClick = () => {
    window.open(RESUME_DRIVE_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="home">
      <div className="HomePage">
        <div className="HomeText">
          <h1>Hi There!</h1>
          <h1 id="user-detail-name">
            I'M <b>THIRUMALAI E</b>
          </h1>
          <p className="HomeIntro">
            Hey, I’m a full stack developer.
          </p>
          <Typed />
          <a
            href={pdf}
            id="resume-link-home"
            target="_blank"
            rel="noopener noreferrer"
            className="homeResumeBtn"
            onClick={handleResumeClick}
            download="Thirumalai-E-Resume.pdf"
          >
            Resume <FaDownload />
          </a>
        </div>

        <Lottie className="illustration" animationData={SpaceBoy} loop={true} />
      </div>
    </section>
  );
};

export default Home;
