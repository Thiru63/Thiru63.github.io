import React from "react";
import {
  FaReact,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaNpm,
  FaBootstrap,
  FaJava,
  FaUsers,
  FaLightbulb,
  FaComments,
  FaSyncAlt,
  FaClock,
  FaRocket,
  FaBrain,
} from "react-icons/fa";
import { DiNodejs, DiJavascript1 } from "react-icons/di";
import {
  SiExpress,
  SiMongodb,
  SiTypescript,
  SiNextdotjs,
  SiNestjs,
  SiPostgresql,
  SiRedux,
  SiSpringboot,
  SiTailwindcss,
  SiFirebase,
  SiKotlin,
  SiPostman,
} from "react-icons/si";

const Skills = ({ skill }) => {
  const icon = {
    React: <FaReact />,
    "Next.js": <SiNextdotjs />,
    Redux: <SiRedux />,
    Node: <DiNodejs />,
    NestJS: <SiNestjs />,
    Express: <SiExpress />,
    PostgreSQL: <SiPostgresql />,
    MongoDb: <SiMongodb />,
    JavaScript: <DiJavascript1 />,
    TypeScript: <SiTypescript />,
    Java: <FaJava />,
    "Spring Boot": <SiSpringboot />,
    Python: <FaPython />,
    Kotlin: <SiKotlin />,
    "Tailwind CSS": <SiTailwindcss />,
    Bootstrap: <FaBootstrap />,
    Firebase: <SiFirebase />,
    Git: <FaGitAlt />,
    Github: <FaGithub />,
    Postman: <SiPostman />,
    Npm: <FaNpm />,
    "AI / LLM APIs": <FaBrain />,
    // Soft Skills
    Teamwork: <FaUsers />,
    "Problem Solving": <FaLightbulb />,
    Communication: <FaComments />,
    Adaptability: <FaSyncAlt />,
    "Time Management": <FaClock />,
    "Quick Learner": <FaRocket />,
    "Product Thinking": <FaBrain />,
  };

  return (
    <div title={skill} className="SkillBox skills-card">
      <div className="skills-card-img">
        {icon[skill]}
        <p className="skills-card-name" style={{ fontSize: "1rem" }}>
          {skill}
        </p>
      </div>
    </div>
  );
};

export default Skills;
