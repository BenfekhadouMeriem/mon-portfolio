import React, { memo } from 'react';
import { useI18n } from '../../i18n/I18nProvider';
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
import postgresqlPic from "../assets/icons/postgresql.svg";
import firebasePic from "../assets/icons/firebase.svg";
import angularPic from "../assets/icons/angular.svg";
import springPic from "../assets/icons/spring.svg";

// Ordre logique : Frontend → Backend → Mobile → Bases de données → Outils
const SKILLS = [
  // Frontend
  { name: 'HTML', className: 'skill-html', src: htmlPic },
  { name: 'CSS', className: 'skill-css', src: cssPic },
  { name: 'JavaScript', className: 'skill-js', src: jsPic },
  { name: 'React', className: 'skill-react', src: reactPic },
  { name: 'Next.js', className: 'skill-nextjs', src: nextjsPic },
  { name: 'Angular', className: 'skill-angular', src: angularPic },
  { name: 'Tailwind CSS', className: 'skill-tailwind', src: tailwindPic },
  { name: 'Bootstrap', className: 'skill-bootstrap', src: bootstrapPic },
  // Backend
  { name: 'Node.js', className: 'skill-node', src: nodePic },
  { name: 'PHP', className: 'skill-php', src: phpPic },
  { name: 'Laravel', className: 'skill-laravel', src: laravelPic },
  { name: 'Python', className: 'skill-python', src: pythonPic },
  { name: 'Django', className: 'skill-django', src: djangoPic },
  { name: 'Spring Boot', className: 'skill-spring', src: springPic },
  // Mobile
  { name: 'Dart', className: 'skill-dart', src: dartPic },
  { name: 'Flutter', className: 'skill-flutter', src: flutterPic },
  // Bases de données
  { name: 'MySQL', className: 'skill-mysql', src: mysqlPic },
  { name: 'PostgreSQL', className: 'skill-postgresql', src: postgresqlPic },
  { name: 'MongoDB', className: 'skill-mongodb', src: mongoPic },
  { name: 'Firebase', className: 'skill-firebase', src: firebasePic },
  // Outils
  { name: 'Git', className: 'skill-git', src: gitPic },
  { name: 'GitHub', className: 'skill-github', src: githubPic },
];


function Skills() {
  const { t } = useI18n();
  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">{t('skills.title')}</h2>
      <div className="skills-container skills-container--flat">
        {SKILLS.map((skill) => (
          <div key={skill.name} className={`skill-tile ${skill.className}`}>
            <div className="skill-icon">
              <img src={skill.src} alt={skill.name} loading="lazy" decoding="async" />
            </div>
            <span className="skill-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default memo(Skills);
