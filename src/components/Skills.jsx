import React from 'react';
import { SiHtml5, SiCss3, SiJavascript, SiReact, SiNodedotjs, SiPython, SiMongodb, SiGit, SiExpress, SiBootstrap, SiTailwindcss, SiWebpack, SiJest, SiDocker, SiPostgresql, SiFirebase, SiGraphql } from 'react-icons/si';

export default function Skills() {
  const skills = [
    { name: 'HTML', className: 'skill-html', icon: <SiHtml5 style={{ color: 'white', fill: 'white' }} />, dots: 8 },
    { name: 'CSS', className: 'skill-css', icon: <SiCss3 style={{ color: 'white', fill: 'white' }} />, dots: 7 },
    { name: 'JavaScript', className: 'skill-js', icon: <SiJavascript style={{ color: 'white', fill: 'white' }} />, dots: 6 },
    { name: 'React', className: 'skill-react', icon: <SiReact style={{ color: 'white', fill: 'white' }} />, dots: 5 },
    { name: 'Node.js', className: 'skill-node', icon: <SiNodedotjs style={{ color: 'white', fill: 'white' }} />, dots: 4 },
    { name: 'Python', className: 'skill-python', icon: <SiPython style={{ color: 'white', fill: 'white' }} />, dots: 6 },
    { name: 'MongoDB', className: 'skill-mongodb', icon: <SiMongodb style={{ color: 'white', fill: 'white' }} />, dots: 5 },
    { name: 'Git', className: 'skill-git', icon: <SiGit style={{ color: 'white', fill: 'white' }} />, dots: 7 },
    { name: 'Express', className: 'skill-express', icon: <SiExpress style={{ color: 'white', fill: 'white' }} />, dots: 4 },
    { name: 'Bootstrap', className: 'skill-bootstrap', icon: <SiBootstrap style={{ color: 'white', fill: 'white' }} />, dots: 6 },
    { name: 'Tailwind CSS', className: 'skill-tailwind', icon: <SiTailwindcss style={{ color: 'white', fill: 'white' }} />, dots: 5 },
    { name: 'Webpack', className: 'skill-webpack', icon: <SiWebpack style={{ color: 'white', fill: 'white' }} />, dots: 4 },
    { name: 'Jest', className: 'skill-jest', icon: <SiJest style={{ color: 'white', fill: 'white' }} />, dots: 3 },
    { name: 'Docker', className: 'skill-docker', icon: <SiDocker style={{ color: 'white', fill: 'white' }} />, dots: 4 },
    { name: 'PostgreSQL', className: 'skill-postgresql', icon: <SiPostgresql style={{ color: 'white', fill: 'white' }} />, dots: 5 },
    { name: 'Firebase', className: 'skill-firebase', icon: <SiFirebase style={{ color: 'white', fill: 'white' }} />, dots: 4 },
    { name: 'GraphQL', className: 'skill-graphql', icon: <SiGraphql style={{ color: 'white', fill: 'white' }} />, dots: 3 },
  ];

  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">My Skills</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div key={index} className={`skill-item ${skill.className}`}>
            <div className="skill-icon">{skill.icon}</div>
            <div className="dots-container">
              {Array.from({ length: 10 }, (_, i) => (
                <span
                  key={i}
                  className={`dot ${i < skill.dots ? 'active' : ''}`}
                ></span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}