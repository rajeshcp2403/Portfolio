import "./Navbar.css";

export default function Navbar({ setSection, section }) {
  const navItems = [
    { id: "profile", label: "Profile" },
    { id: "internship", label: "Internship" },
    { id: "projects", label: "Projects" },
    { id: "certificates", label: "Certificates" },
    { id: "contact", label: "Contact" },
  ];
  return (
    <nav className="navbar">
      <ul>
        {navItems.map(item => (
          <li
            key={item.id}
            className={section === item.id ? "active" : ""}
            onClick={() => setSection(item.id)}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </nav>
  );
}