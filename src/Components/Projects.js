import React from "react";
import ProjectBox from "./ProjectBox";
import bookManager from "../images/book-manager-platform.jpg";
import sportsTravel from "../images/sports-travel-platform.svg";
import eventManagement from "../images/event-management-app.svg";
import tenantManager from "../images/tenant-manager-app.svg";

const Projects = () => {
  return (
    <section id="projects">
      <h1 className="projectHeading">
        My <b>Projects</b>
      </h1>
      <div className="project">
        <ProjectBox
          projectPhoto={bookManager}
          stack={[
            "Next.js ",
            "TypeScript ",
            "Tailwind CSS ",
            "Express ",
            "MongoDB ",
            "AI (Gemini/Groq) ",
          ]}
          projectName="BookManagerPlatform"
        />
        <ProjectBox
          projectPhoto={sportsTravel}
          stack={[
            "NestJS ",
            "JavaScript ",
            "Full Stack ",
            "OpenAI ",
            "GenAI ",
            "REST API ",
          ]}
          projectName="SportsTravelPlatform"
        />
        <ProjectBox
          projectPhoto={eventManagement}
          stack={[
            "Next.js ",
            "TypeScript ",
            "Tailwind CSS ",
            "Shadcn UI ",
            "PHP API ",
          ]}
          projectName="EventManagementApp"
        />
        <ProjectBox
          projectPhoto={tenantManager}
          stack={[
            "Kotlin ",
            "Jetpack Compose ",
            "Firebase ",
            "Firestore ",
            "Android ",
          ]}
          projectName="TenantManager"
        />
      </div>
    </section>
  );
};

export default Projects;
