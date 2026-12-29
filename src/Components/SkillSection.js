import React from "react";
import Skills from "./Skills";

const SkillSection = () => {
  return (
    <section id="skills">
      <h1 className="SkillsHeading">
        Professional <b>Skillset</b>
      </h1>

      <h2 className="SkillsSubHeading">Technical Skills</h2>
      <div className="skills">
        <Skills skill="React" />
        <Skills skill="Next.js" />
        <Skills skill="Redux" />
        <Skills skill="Node" />
        <Skills skill="NestJS" />
        <Skills skill="Express" />
        <Skills skill="PostgreSQL" />
        <Skills skill="MongoDb" />
        <Skills skill="JavaScript" />
        <Skills skill="TypeScript" />
        <Skills skill="Java" />
        <Skills skill="Spring Boot" />
        <Skills skill="Python" />
        <Skills skill="Kotlin" />
        <Skills skill="Tailwind CSS" />
        <Skills skill="Bootstrap" />
        <Skills skill="Firebase" />
        <Skills skill="AI / LLM APIs" />
        <Skills skill="Git" />
        <Skills skill="Github" />
        <Skills skill="Postman" />
        <Skills skill="Npm" />
      </div>

      <h2 className="SkillsSubHeading">Soft Skills</h2>
      <div className="skills">
        <Skills skill="Teamwork" />
        <Skills skill="Problem Solving" />
        <Skills skill="Communication" />
        <Skills skill="Adaptability" />
        <Skills skill="Time Management" />
        <Skills skill="Quick Learner" />
        <Skills skill="Product Thinking" />
      </div>
    </section>
  );
};

export default SkillSection;
