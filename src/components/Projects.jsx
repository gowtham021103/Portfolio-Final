import React from 'react';
import { FolderGit2, ExternalLink } from 'lucide-react';

const Projects = () => {
  const projectList = [
    {
      title: "MERN Stack E-Commerce Web Application",
      tech: "React, Node.js, Express.js, REST APIs, Razorpay SDK, MongoDB",
      link: "https://ecommerce-full-stack-khaki-xi.vercel.app/",
      points: [
        "Developed a responsive full-stack e-commerce platform using React (Vite), Node.js, Express.js, and MongoDB Atlas.",
        "Integrated Razorpay payment gateway in test mode for secure online transactions.",
        "Built REST APIs for product management, authentication, and order processing.",
        "Implemented state persistence using Context API and localStorage.",
        "Improved application reliability through robust error handling and asynchronous database management.",
        "Deployed and maintained the application using modern cloud deployment platforms."
      ]
    },
    {
      title: "Timesheet Management System",
      tech: "React, Vite, Django, REST API, CSS3 Grid/Flexbox",
      link: "https://timesheet-system-delta.vercel.app/",
      points: [
        "Developed a multi-role timesheet management platform supporting Admin, HR, Client, Manager, Team Lead, and Employee roles.",
        "Created responsive dashboards for tracking, submission, and approval workflows.",
        "Built backend APIs using Django to support real-time data management and reporting.",
        "Implemented role-based access and workflow automation features.",
        "Deployed the application using Render for production access."
      ]
    }
  ];

  return (
    <section id="projects" className="section relative">
      <div className="container">
        <h2 className="section-title">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        
        <div className="projects-grid">
          {projectList.map((project, index) => (
            <div key={index} className="glass-card project-card">
              <div className="project-icon-wrapper">
                <FolderGit2 className="text-accent-cyan" size={32} />
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-tech text-accent-purple">{project.tech}</p>
              
              <ul className="project-points text-secondary">
                {project.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
              
              <div className="project-links mt-4">
                  <a href={project.link} className="btn btn-outline small">
                  View Source <ExternalLink size={16} />
                </a>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
