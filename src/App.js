import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import Lottie from "lottie-react";
import Nav from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import About from "./Components/About";
import Resume from "./Components/Resume";
import Projects from "./Components/Projects";
import SkillSection from "./Components/SkillSection";
import Contact from "./Components/Contact";
import Github from "./Components/Github";
import nightsky from "./LottieFiles/night-sky.json";

function App() {
  return (
    <div>
      <Lottie className="bg" animationData={nightsky} loop={true} />
      <Lottie className="bgtwo" animationData={nightsky} loop={true} />
      <Lottie className="bgtemp" animationData={nightsky} loop={true} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Nav />
              <main>
                <Home />
                <About />
                <Github />
                <SkillSection />
                <Projects />
                <Contact />
              </main>
              <Footer />
            </>
          }
        />
        <Route path="/resume" element={<Resume />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
