import { useState } from "react";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile"; // <-- fix path
import Internship from "./components/Internship";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import "./App.css";

export default function App() {
  const [section, setSection] = useState("profile");

  return (
    <div className="app-root">
      <Navbar setSection={setSection} section={section} />
      <main>
        {section === "profile" && <Profile />}      {/* <-- fix casing */}
        {section === "internship" && <Internship />}
        {section === "projects" && <Projects />}
        {section === "certificates" && <Certificates />}
        {section === "contact" && <Contact />}
      </main>
    </div>
  );
}
