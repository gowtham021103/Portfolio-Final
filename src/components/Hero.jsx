import React from 'react';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="hero-section section">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <span className="badge">Available for Work</span>
          <h1 className="hero-title">
            Hi, I'm <span className="text-gradient">Gowtham</span><br />
            Full Stack Developer.
          </h1>
          <p className="hero-description text-secondary delay-100">
            I build modern, scalable web applications using React.js, Node.js, and Django. 
            Passionate about creating seamless user experiences and robust backend architectures.
          </p>
          
          <div className="hero-cta delay-200">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={18} />
            </a>
            {/* You can add href to an actual resume PDF file here later */}
            <a href="#contact" className="btn btn-outline">
              Contact Me <ArrowRight size={18} />
            </a>
          </div>
        </div>
        
        {/* Abstract visual element instead of a photo placeholder for a cleaner premium look */}
        <div className="hero-visual animate-fade-in delay-300">
          <div className="glass visual-card">
            <div className="code-snippet">
              <pre>
                <code>
{`const developer = {
  name: "Gowtham Kannan",
  role: "Full Stack Developer",
  skills: [
    "React.js", "Node.js", 
    "Express", "MongoDB",
    "Django", "Python"
  ],
  isPassionate: true
};

developer.buildFuture();`}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
