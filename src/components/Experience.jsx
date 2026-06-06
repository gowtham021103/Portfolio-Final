import React from 'react';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="section relative">
      <div className="container">
        <h2 className="section-title">
          Professional <span className="text-gradient">Experience</span>
        </h2>
        
        <div className="experience-timeline">
          <div className="glass-card experience-card">
            <div className="experience-header">
              <div>
                <h3 className="role">Full Stack Developer Intern</h3>
                <h4 className="company"><Briefcase className="inline-icon small" /> VDart Technologies, Tiruchirapalli</h4>
              </div>
              <span className="date-badge">Nov 2025 – Dec 2025</span>
            </div>
            
            <ul className="experience-duties">
              <li>Built responsive and user-friendly interfaces for employee work-hour management.</li>
              <li>Developed RESTful APIs for timesheet submission, tracking, and reporting.</li>
              <li>Implemented database operations and backend functionality using Django.</li>
              <li>Collaborated on application deployment and testing in a real-world development environment.</li>
              <li>Improved skills in full-stack development, API integration, debugging, and software deployment.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
