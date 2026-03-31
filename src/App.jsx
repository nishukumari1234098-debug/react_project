import './index.css'
import myImage from './assets/image.png';

function App() {

  return (
    <>
    <header>
      <div className='head'>
        <div className='namelogo'>
          <div className='logo'>NS</div>
          <div>
            <h1>Nisha Singh</h1>
            <p>BCA Student</p>
          </div>
        </div>

        <div>
          <nav>
            <ul className='navbar'>
              <li><a href="#about">About</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#project">Project</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>

    <main>

      <section className='herosec'>
        <p className='hii'>Hello, I'm</p>
        <h1>Nisha <span>Singh</span></h1>
        <p className='info'>A passionate BCA student dedicated to learning and creating innovative web solutions. I love building interactive applications and exploring new technologies to solve real-world problems</p>
        <img src={myImage} alt="image" />
      </section>

      
      <section className='about'>
        <div className='about-head'>
          <h2>About Me</h2>
          <p>Get to Know me better</p>
        </div>

        <div className='about-body'>
          <h3>I'm a BCA Student passionate about Web Development</h3>

          <p>Hi! I'm Nisha Kumari, currently pursuing Bachelor of Computer Applications (BCA). I have a strong passion for web development and creating user-friendly applications that make a difference.</p>
          <p>Throughout my academic journey, I've worked on various projects that have helped me strengthen my skills in HTML, CSS, JavaScript, and other web technologies. I'm always eager to learn new things and take on challenging projects.</p>
          <p>When I'm not coding, I enjoy exploring new design trends, contributing to open-source projects, and staying updated with the latest technology developments. I believe in continuous learning and growth.</p>
        </div>
      </section>


      <section className='education-sec'>
        <h2>Education</h2>

        <div className='eduBox'>
          <h3>Bachelor of Computer Applications (BCA)</h3>
          <p className='year'><span>2025 - 2028</span></p>
          <p>Currently pursuing BCA degree with focus on web development, programming fundamentals, database management, and software engineering. Maintaining excellent academic performance with hands-on project experience.</p>
        </div>

        <div className='eduBox'>
          <h3>Higher Secondary Education</h3>
          <p className='year'><span>2023 - 2024</span></p>
          <p>Completed 12th grade with Arts stream, building a strong foundation in communication, critical thinking, and creativity. This phase helped me develop discipline, consistency, and interest in learning new skills, which later motivated me to explore the field of computer applications and web development.</p>
        </div>

        <div className='eduBox'>
          <h3>Secondary Education</h3>
          <p className='year'><span>2022 - 2023</span></p>
          <p>Completed 10th grade with good academic performance. This was the stage where I started developing curiosity towards computers and technology, which later shaped my interest in programming and web technologies.</p>
        </div>
      </section>


      <section className='project-section'>
        <div className='pro-head'>
          <h2>My Projects</h2>
          <p>Some of my recent work</p>
        </div>

        <div className='project-sec'>
          <div className='project-box'>
            <div className='logo-pro'>🎓</div>
            <h3>Student Portal Website</h3>
            <p>A comprehensive student management portal built with HTML and CSS. Features include student registration, course management, and attendance tracking with a clean and intuitive user interface.</p>
            <div className='used'>
              <p>HTML</p>
              <p>CSS</p>
              <p>Responsive</p>
            </div>
            <button className='pro-btn'><a href="https://css-silk-gamma.vercel.app/">Live Demo</a></button>
          </div>

          <div className='project-box'>
            <div className='logo-pro'>💬</div>
            <h3>Random Quote Generator</h3>
            <p>A dynamic quote generator application that displays random inspirational quotes. Built with JavaScript, featuring smooth animations and the ability to share quotes on social media.</p>
            <div className='used'>
              <p>HTML</p>
              <p>CSS</p>
              <p>JavaScript</p>
            </div>
            <button className='pro-btn'><a href="https://nishukumari1234098-debug.github.io/phase---3-projects/Quote%20genrator/">Live Demo</a></button>
          </div>

          <div className='project-box'>
            <div className='logo-pro'>🎨</div>
            <h3>Interactive Quiz App</h3>
            <p>An engaging quiz application with multiple-choice questions, score tracking, and instant feedback. Built with JavaScript, featuring timer functionality, progress tracking, and result analysis.</p>
            <div className='used'>
              <p>HTML</p>
              <p>CSS</p>
              <p>JavaScript</p>
              <p>Responsive</p>
            </div>
            <button className='pro-btn'><a href="https://nishukumari1234098-debug.github.io/phase---3-projects/Interactive%20quiz/">Live Demo</a></button>
          </div>

        </div>

      </section>
    </main>


    <footer>
      <p>&copy; 2026 Nisha Singh. All Rights Reserved. | Designed with ❤️ by Nisha Singh</p>
    </footer>

    </>

  )
}

export default App