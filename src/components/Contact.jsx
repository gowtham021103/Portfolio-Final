import React from 'react';
import { Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section relative">
      <div className="container">
        <h2 className="section-title">
          Get In <span className="text-gradient">Touch</span>
        </h2>
        
        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="text-2xl font-bold mb-4">Let's Connect</h3>
            <p className="text-secondary mb-8">
              I'm currently looking for new opportunities as a Frontend, React, or Full Stack Developer. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="info-item glass-card mb-4">
              <Mail className="text-accent-cyan" />
              <div>
                <h4>Email</h4>
                <a href="mailto:gowthamkrish168@gmail.com" className="text-secondary hover:text-accent-cyan">gowthamkrish168@gmail.com</a>
              </div>
            </div>
            
            <div className="info-item glass-card">
              <MapPin className="text-accent-purple" />
              <div>
                <h4>Location</h4>
                <p className="text-secondary">Tamil Nadu, India</p>
              </div>
            </div>
          </div>
          
          <div className="contact-form-wrapper glass-card">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="Your Name" className="form-control" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Your Email" className="form-control" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Your Message" className="form-control"></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-full justify-center">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
