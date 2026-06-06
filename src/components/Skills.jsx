import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "React Router", "Context API", "Responsive Web Design"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "Django", "REST APIs"]
    },
    {
      title: "Database",
      skills: ["SQL", "MongoDB"]
    },
    {
      title: "Languages & Tools",
      skills: ["JavaScript", "Python", "Git / GitHub", "Vercel", "Render"]
    }
  ];

  return (
    <section id="skills" className="section relative">
      <div className="container">
        <h2 className="section-title">
          Technical <span className="text-gradient">Skills</span>
        </h2>
        
        <div className="skills-container">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-card skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-wrap">
                {category.skills.map((skill, i) => (
                  <span key={i} className="skill-badge">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
