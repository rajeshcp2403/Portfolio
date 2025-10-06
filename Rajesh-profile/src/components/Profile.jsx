import "./Profile.css";

export default function Profile() {
  return (
    <section className="profile-section">
      <div className="profile-content">
        <h1>Rajesh C P</h1>
        <h2>Computer Science Engineer</h2>
        <ul>
          <li>
            <strong>Education:</strong> B.Tech in Computer Science & Engineering, G Madegowda Institute of Technology, 2021-2025
          </li>
          <li>
            <strong>Skills:</strong> Python, Java, C, HTML, CSS, JavaScript, SQL, React JS,SpringBoot ,Data Structures, Algorithms
          </li>
          <li>
            <strong>Interests:</strong> Web Development, Full Stack web Development,Java Developer,Python Developer, Problem Solving
          </li>
        </ul>
      </div>
      <div className="profile-img-wrapper">
        <img
          src="/assets/RAJESHCP.jpg"
          alt="Rajesh C P"
          className="profile-img"
        />
      </div>
    </section>
  );
}