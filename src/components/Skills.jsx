import React from 'react';
import { SiHtml5, SiCss3, SiJavascript, SiReact, SiNodedotjs, SiPython, SiMongodb, SiGit, SiExpress, SiBootstrap, SiTailwindcss, SiWebpack, SiJest, SiDocker, SiPostgresql, SiFirebase, SiGraphql } from 'react-icons/si';
import htmlPic from "../assets/icons/html.svg";
import cssPic from "../assets/icons/css.svg";
import jsPic from "../assets/icons/js.svg";
import reactPic from "../assets/icons/react.svg";
import nodePic from "../assets/icons/node1.svg";
import tailwindPic from "../assets/icons/tailwind.svg";
import pythonPic from "../assets/icons/python.svg";
import mongoPic from "../assets/icons/mongodb.svg";
import gitPic from "../assets/icons/git.svg";
import bootstrapPic from "../assets/icons/bootstrap.svg";
import djangoPic from "../assets/icons/django.svg";
import laravelPic from "../assets/icons/laravel.svg";
import phpPic from "../assets/icons/php.svg";
import flutterPic from "../assets/icons/flutter.svg";
import dartPic from "../assets/icons/dart.svg";
import mysqlPic from "../assets/icons/mysql.svg";
import nextjsPic from "../assets/icons/nextjs.svg";
import githubPic from "../assets/icons/github.svg";
//import expressPic from "../assets/icons/express.svg";
//import webpackPic from "../assets/icons/webpack.svg";
//import jestPic from "../assets/icons/jest.svg";
//import dockerPic from "../assets/icons/docker.svg";
import postgresqlPic from "../assets/icons/postgresql.svg";
import firebasePic from "../assets/icons/firebase.svg";
//import graphqlPic from "../assets/icons/graphql.svg";

export default function Skills() {
const skills = [
  { name: 'HTML', className: 'skill-html', icon: <img src={htmlPic} alt="HTML" />, dots: 9 },
  { name: 'CSS', className: 'skill-css', icon: <img src={cssPic} alt="CSS" />, dots: 8 },
  { name: 'JavaScript', className: 'skill-js', icon: <img src={jsPic} alt="JavaScript" />, dots: 7 },
  { name: 'React', className: 'skill-react', icon: <img src={reactPic} alt="React" />, dots: 8 },
  { name: 'Node.js', className: 'skill-node', icon: <img src={nodePic} alt="Node.js" />, dots: 6 },
  { name: 'Tailwind CSS', className: 'skill-tailwind', icon: <img src={tailwindPic} alt="Tailwind CSS" />, dots: 7 },
  { name: 'PHP', className: 'skill-php', icon: <img src={phpPic} alt="PHP" />, dots: 8 },
  { name: 'Laravel', className: 'skill-laravel', icon: <img src={laravelPic} alt="Laravel" />, dots: 9 },
  { name: 'Bootstrap', className: 'skill-bootstrap', icon: <img src={bootstrapPic} alt="Bootstrap" />, dots: 8 },
  { name: 'Python', className: 'skill-python', icon: <img src={pythonPic} alt="Python" />, dots: 6 },
  { name: 'Django', className: 'skill-django', icon: <img src={djangoPic} alt="Django" />, dots: 5 },
  { name: 'Next.js', className: 'skill-nextjs', icon: <img src={nextjsPic} alt="Next.js" />, dots: 5 },
  { name: 'Dart', className: 'skill-dart', icon: <img src={dartPic} alt="Dart" />, dots: 7 },
  { name: 'Flutter', className: 'skill-flutter', icon: <img src={flutterPic} alt="Flutter" />, dots: 7 },
  { name: 'Firebase', className: 'skill-firebase', icon: <img src={firebasePic} alt="Firebase" />, dots: 7 },
  { name: 'MySQL', className: 'skill-mysql', icon: <img src={mysqlPic} alt="MySQL" />, dots: 9 },
  { name: 'MongoDB', className: 'skill-mongodb', icon: <img src={mongoPic} alt="MongoDB" />, dots: 6 },
  { name: 'PostgreSQL', className: 'skill-postgresql', icon: <img src={postgresqlPic} alt="PostgreSQL" />, dots: 5 },
  { name: 'GitHub', className: 'skill-github', icon: <img src={githubPic} alt="GitHub" />, dots: 9 },
  { name: 'Git', className: 'skill-git', icon: <img src={gitPic} alt="Git" />, dots: 9 },
  
  //{ name: 'Express', className: 'skill-express', icon: <img src={expressPic} alt="Express" />, dots: 4 },
  /*{ name: 'Webpack', className: 'skill-webpack', icon: <img src={webpackPic} alt="Webpack" />, dots: 4 },
  { name: 'Jest', className: 'skill-jest', icon: <img src={jestPic} alt="Jest" />, dots: 3 },
  { name: 'Docker', className: 'skill-docker', icon: <img src={dockerPic} alt="Docker" />, dots: 4 },
  { name: 'GraphQL', className: 'skill-graphql', icon: <img src={graphqlPic} alt="GraphQL" />, dots: 3 },*/
];
  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">My Skills</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div key={index} className={`skill-item ${skill.className}`}>
           <div className="skill-content">
              <div className="skill-icon">{skill.icon}</div>
              <br />
              <span className="skill-name">{skill.name}</span>
            </div>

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