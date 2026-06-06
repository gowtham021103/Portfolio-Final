import React from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section relative">
      <div className="container">
        <h2 className="section-title">
          About <span className="text-gradient">Me</span>
        </h2>
        
        <div className="about-grid">
          <div className="glass-card about-summary">
            <h3 className="card-title"><BookOpen className="inline-icon" /> Summary</h3>
            <p className="text-secondary">
              Full Stack Developer with hands-on experience building and deploying modern web applications using 
              React.js, Node.js, Express.js, MongoDB, and Django. Completed a Full Stack Development Internship where 
              I designed and developed a Timesheet Management System for employee work-hour tracking and reporting. 
            </p>
            <p className="text-secondary mt-4">
              Skilled in creating responsive user interfaces, developing RESTful APIs, integrating third-party services, 
              and deploying applications to cloud platforms. Seeking opportunities to contribute and grow in a professional 
              development environment.
            </p>
          </div>
          
          <div className="glass-card about-education">
            <h3 className="card-title"><GraduationCap className="inline-icon" /> Education</h3>
            
            <div className="education-item">
              <h4>M.Sc Computer Science</h4>
              <p className="text-accent">Bishop Heber College, Tiruchirapalli</p>
              <span className="date-badge">2024 - 2026</span>
            </div>
            
            <div className="education-separator"></div>
            
            <div className="education-item">
              <h4>Bachelor of Computer Applications</h4>
              <p className="text-accent">JJ College of Arts and Science, Pudukkottai</p>
              <span className="date-badge">2021 - 2024</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
