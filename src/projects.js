import React from 'react';
import './projects.css';

function Projects() {
  const projectList = [
    {
      title: "Portfolio Website",
      description: "Personal portfolio built with React to showcase my skills, projects and academic work. Includes routing, responsive layout, and a clean component structure.",
      tech: "React, React Router, CSS",
      link: "#"
    },
    {
      title: "WheelWorks / BikeCare Pro (Bike Service Management)",
      description: "A full-featured bike service management system with customer records, service orders, billing, and PDF receipt generation. Admin dashboard to add parts & view data.",
      tech: "Python (Tkinter), MySQL, FPDF",
      link: "#"
    },
    {
      title: "Intelligent Exam Paper Generator",
      description: "Generates exam papers automatically from a question bank using a hybrid algorithmic approach (DP + Genetic Algorithm). Supports constraints, PDF export and question categorization.",
      tech: "Python, MySQL, Algorithms (DP, GA), matplotlib",
      link: "#"
    },
    
    {
      title: "Recipe Finder",
      description: "A recipe suggestion web app that provides easy and affordable recipes based on user-input ingredients. Focus on helpful UX and filtering by budget/ingredients.",
      tech: "JavaScript, HTML/CSS, Backend API",
      link: "#"
    }
  ];

  return (
    <div className="projects-container">
      <h1 className="section-title">My Projects</h1>

      <div className="project-grid">
        {projectList.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>

            <p className="tech-stack">
              <strong>Tech Used:</strong> {project.tech}
            </p>

            <a href={project.link} className="project-btn">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
