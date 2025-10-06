import "./Projects.css";

export default function Projects() {
  return (
    <section className="section projects-section animate">
      <h2>Projects</h2>
      <ul>
        <li>
          <strong><a href="https://github.com/rajeshcp2403/Chat-app">Chat Application</a></strong><br />
          <span>React JS, HTML,CSS,JS</span><br />
          Built a real-time chat application using React.js and Firebase to support one-to-one and group messaging with 
          live updates. 
          Implemented Firebase Authentication (Email/Password & Google Sign-In) for secure and scalable user access. 
          Integrated Firestore database to ensure instant message synchronization and reliable data retrieval. 
          Designed a responsive UI/UX with persistent login and React hooks, improving overall user experience. 
        </li>
        <li>
          <strong>Ayurvedic Plant Leaf Classification using ML & DL (Team Leader)</strong><br />
          <span>Python, CNN, TensorFlow, HTML/CSS, JavaScript and NumPy </span><br />
          Led a team in developing a CNN-based web application for Ayurvedic plant leaf classification using TensorFlow 
          and Flask. 
          Guided the team in implementing image preprocessing (resizing, normalization, augmentation) to enhance 
          model accuracy. 
          Improved classification accuracy of Ayurvedic plant leaf dataset by 15% using CNN-based preprocessing 
          techniques. Achieved 92% model accuracy, improving classification by 15%. 
          Oversaw integration of tools like NumPy, OpenCV, Matplotlib, HTML/CSS, and JavaScript for full-stack 
          development and visualization.
        </li>
        <li>
          <strong><a href="https://github.com/rajeshcp2403/TodoApplication">Todo Application</a></strong><br />
          <span>React JS, HTML, CSS, JS</span><br />
          Developed a dynamic Todo Application using React.js that allows users to add, edit, delete, and mark tasks as completed. Implemented state management with React hooks for seamless updates and interactive UI. Features include persistent storage using localStorage, responsive design for mobile and desktop, and intuitive task filtering for improved productivity.
        </li>
      </ul>
    </section>
  );
}