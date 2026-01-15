import React, { useContext } from "react";
import "./SoftwareSkill.css";
import { skillsSection } from "../../portfolio";
import StyleContext from "../../contexts/styleContext";

const renderSkills = (title, skills, isDark) => (
  <div className="skill-row">
    <h3 className="skill-category-title">{title}</h3>
    <ul className="dev-icons inline-icons">
      {skills.map((skill, i) => (
        <li  key={i}
                 id={skill.id}
                className="software-skill-inline "
                name={skill.skillName}>
          {skill.fontAwesomeClassname ? (
            <i className={skill.fontAwesomeClassname}></i>
          ) : (
            <img
              src={skill.Image}
              alt={skill.skillName}
              className="skill-image"
            />
          )}
          <p className={isDark ? "darkp" : "lightp"}>{skill.skillName}</p>
        </li>
      ))}
    </ul>
  </div>
);

function SoftwareSkill() {
  const { isDark } = useContext(StyleContext);
  const { backend, frontend, database } = skillsSection.softwareSkills;

  return (
    <div className="software-skills-main-div">
      {renderSkills("Backend: ", backend, isDark)}
      {renderSkills("Frontend: ", frontend, isDark)}
      {renderSkills("Database & DevOps: ", database, isDark)}
    </div>
  );
}

export default SoftwareSkill;
