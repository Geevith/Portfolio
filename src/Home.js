import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className='home-container'>
      <div className='intro'>
        
        <div className='image-wrapper'>
            <img src='/developer_img.jpg' alt="developer img" />
        </div>

        <div className='introtext'>
          {/* Added spans for specific styling/animation, content remains same */}
          <h1>
            <span className='wave'>👋</span> Hello There! <br />
            I'm <span className='highlight'>Geevith</span>
          </h1>
          <h3>
            A CS student who loves turning caffeine and curiosity into cool projects.
            I write code, break code, fix code — and learn something new every time.
            Welcome to my little corner of the internet!
          </h3>
        </div>

      </div>
    </div>
  );
}

export default Home;