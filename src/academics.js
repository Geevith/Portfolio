import React from 'react';
import './academics.css';

function Academics() {
  return (
    <div className='academics-container'>
      <h1 className='section-title'>Academic Journey</h1>
      
      <div className='timeline'>
        
        {/* B.Tech */}
        <div className='timeline-item'>
          <div className='timeline-dot'></div>
          <div className='timeline-content'>
            <h2>Bachelor of Technology – Computer Science and Engineering</h2>
            <h3>SRM Institute of Science and Technology</h3>
            <span className='year'>2023 – 2027</span>
            <p>
              Currently pursuing B.Tech CSE
            </p>
          </div>
        </div>

        {/* 12th Grade */}
        <div className='timeline-item'>
          <div className='timeline-dot'></div>
          <div className='timeline-content'>
            <h2>Higher Secondary Education (12th Grade)</h2>
            <h3>Velammal Vidyalaya</h3>
            <span className='year'>2021 – 2023</span>
            <p>
              Completed Higher Secondary with specialization in Physics, Chemistry, and Mathematics.
            </p>
          </div>
        </div>

        {/* 10th Grade */}
        <div className='timeline-item'>
          <div className='timeline-dot'></div>
          <div className='timeline-content'>
            <h2>Secondary School Education (10th Grade)</h2>
            <h3>Velammal Vidyalaya</h3>
            <span className='year'>2020 – 2021</span>
            <p>
              Completed 10th Grade with a strong foundation in core subjects and logical reasoning.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Academics;
