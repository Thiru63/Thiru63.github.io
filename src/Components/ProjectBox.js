import React from "react";
import { FaGithub } from "react-icons/fa";
import { CgFileDocument } from "react-icons/cg";

const ProjectBox = ({ projectPhoto, projectName, stack }) => {
  const desc = {
    BookManagerPlatformDesc:
      "A full-stack Book Management Platform (BookShelf) to organize, track, and categorize your reading collection. Features an integrated AI-powered reading assistant (Google Gemini / Groq) for instant summaries, Q&A, and tailored recommendations, plus JWT auth and reading analytics.",
    BookManagerPlatformGithub: "https://github.com/Thiru63/Book-Manager-Platform",
    BookManagerPlatformWebsite: "https://book-manager-platform.vercel.app/",

    SportsTravelPlatformDesc:
      "An AI-assisted Sports Travel Package Platform enabling users to explore sports packages, chat with an AI trip advisor, and submit leads — while admins manage leads, itineraries, add-ons, analytics, and AI content generation.",
    SportsTravelPlatformGithub:
      "https://github.com/Thiru63/Sports-Travel-Platform",
    SportsTravelPlatformWebsite:
      "https://sports-travel-platform-app.vercel.app/",

    EventManagementAppDesc:
      "A full-stack Event Management System to create events, manage attendee registrations, and view comprehensive event details. Prevents overbooking, handles duplicate registrations, and supports timezone-aware display, filtering, and search.",
    EventManagementAppGithub:
      "https://github.com/Thiru63/Omnify-Event-Management-App-UI",
    EventManagementAppWebsite:
      "https://omnify-event-management-app.vercel.app/dashboard",

    TenantManagerDesc:
      "A native Android application (HoHo Tenant) for PG, hostel, and shared-home residents to track rent & utility dues, raise maintenance complaints, submit onboarding and move-out notices, and sync data in real time using Kotlin, Jetpack Compose, and Firebase.",
    TenantManagerGithub: "https://github.com/Thiru63/Tenant-Manager",
    TenantManagerWebsite: "",
  };

  const githubUrl = desc[projectName + "Github"];
  const websiteUrl = desc[projectName + "Website"];

  return (
    <div className="projectBox project-card">
      <div className="projectContent">
        <img className="projectPhoto" src={projectPhoto} alt={projectName} />
        <h3 className="project-title">{projectName}</h3>
        <p className="project-description">{desc[projectName + "Desc"]}</p>
        <p className="project-tech-stack">{stack}</p>
      </div>
      <div className="projectActions">
        {githubUrl && (
          <a
            className="projectbtn project-github-link"
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub /> Github
          </a>
        )}

        {websiteUrl && (
          <a
            className="projectbtn project-deployed-link"
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <CgFileDocument /> Demo
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectBox;
