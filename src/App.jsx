import React from "react";
import "./App.css";

function App() {
  return (
    <div className="resume-container">
      <header>
        <h1>Fahim Billah</h1>
        <p>Frontend Developer | React.js Enthusiast</p>
        <p>Email: fahimbillah.fb3012@gmail.com | Phone: +8801725500388</p>
      </header>

      <section>
        <h2>About Me</h2>
        <p>
          I'm a passionate web developer with experience in building modern,
          responsive web applications using HTML,CSS, JavaScript,React.js
        </p>
      </section>

      <section>
        <h2>Skills</h2>
        <ul>
          <li>React.js, JavaScript </li>
          <li>HTML, CSS, Tailwind</li>
          <li>Node.js, Express (basic)</li>
          <li>Git, GitHub, VS Code</li>
        </ul>
      </section>



      <section>
        <h2>Exprience</h2>
        <ul>
          <li>Digital Marketingn  </li>
         <li>Online Prodact Salls</li>
        </ul>
      </section>

      <section>
        <h2>Education</h2>
        <p>
          <strong>Computer Science & Tecnology ( Diploma in Engineer) </strong> <br />
          Kurigram Polytecnic Institute,Rangpur (Expected 2025)
        </p>
      </section>




      

      <section>
        <h2>Projects</h2>
        <ul>
          <li>
            <strong>Portfolio Website:</strong> A personal portfolio built with
            React and Tailwind CSS.
          </li>
          <li>
            <strong>To-Do App:</strong> A simple task manager using React Hooks.
          </li>
        </ul>
      </section>

      <footer>
        <p>© 2025 Fahim Billah | Built with ❤️ using React.js</p>
      </footer>
    </div>
  );
}

export default App;
