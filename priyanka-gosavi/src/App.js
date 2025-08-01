import { useState, useEffect } from "react";
import styled, { ThemeProvider } from "styled-components";

import { darkTheme, lightTheme } from "./utils/Themes.js";
import Navbar from "./components/Navbar/index.js";
import "./App.css";
import { BrowserRouter as Router } from "react-router-dom";
import HeroSection from "./components/HeroSection/index.js";
import About from "./components/About/index.js";
import Skills from "./components/Skills/index.js";
import Projects from "./components/Projects";

import Contact from "./components/Contact/index.js";
import Footer from "./components/Footer/index.js";
import Experience from "./components/Experience/index.js";
import Education from "./components/Education/index.js";
import ProjectDetails from "./components/ProjectDetails/index.jsx";

const Body = styled.div`
  background-color: ${({ theme }) => theme.bg};
  width: 100%;
  overflow-x: hidden;
`;

const Wrapper = styled.div`
  background:  
    linear-gradient(
      50.73deg,
      rgba(78, 88, 66, 0.5) 10%,   
      rgba(75, 75, 75, 0.1) 0%
    ),
    linear-gradient(
      141.27deg,
      rgba(16, 18, 23, 0.39) 50%,
      rgba(0, 70, 209, 0.15) 100% 
    ),
  width: 100%;
  clip-path: polygon(0 0, 100% 0, 100% 100%,30% 98%, 0 100%);
`;
function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [openModal, setOpenModal] = useState({ state: false, project: null });

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <Router>
        <Navbar />
        <Body>
          <HeroSection />
          <Wrapper>
            <Skills />
            <Experience />
          </Wrapper>
          <Projects openModal={openModal} setOpenModal={setOpenModal} />
          <Wrapper>
            <Education />
            {/* <Contact /> */}
          </Wrapper>
          <Footer />
          {openModal.state && (
            <ProjectDetails openModal={openModal} setOpenModal={setOpenModal} />
          )}
        </Body>
      </Router>
    </ThemeProvider>
  );
}

export default App;
