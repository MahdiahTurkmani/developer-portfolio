import { useState } from "react";

import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Profile from "./components/Profile";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import ThemeToggle from "./components/ThemeToggle";
import Contact from "./components/Contact";
function App() {

  const [darkMode, setDarkMode] =
    useState(true);

  return (

    <div className={
      darkMode
      ? "app dark"
      : "app light"
    }>

<div className="orb orb1"></div>

<div className="orb orb2"></div>

      <Navbar />

      <ThemeToggle
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Header
        message="Welcome to my React Portfolio"
      />

      <Profile
        name="Mahdia Turkmani"
        title="Frontend Developer"
        bio="Passionate about React and modern UI design."
      />

      <About />

      <Projects />
      <Contact />
      <Footer />

    </div>

  );
}

export default App;