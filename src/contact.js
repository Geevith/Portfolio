import React from 'react';
import './contact.css';

function Contact() {
  return (
    <div className='contact-container'>
      <div className='contact-content'>
        <h1>Let's Connect</h1>
        <p>
          Whether you want to discuss a project, ask a question, or just say hi, 
          my inbox is always open!
        </p>
        
        <div className='contact-links'>
          <a href="mailto:gn2137@srmist.edu.in" className='contact-btn'>
            Email Me
          </a>
          <a href="https://www.linkedin.com/in/geevith-navaneethakrishnan-311999345" target="_blank" rel="noopener noreferrer" className='contact-btn'>
            LinkedIn
          </a>
          <a href="https://github.com/Geevith" target="_blank" rel="noopener noreferrer" className='contact-btn'>
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;