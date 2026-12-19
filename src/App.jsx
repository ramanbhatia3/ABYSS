import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import ScrollToTop from "./components/ScrollToTop";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Blogs from "./components/Blogs";
import Quote from "./components/Quote";
import Footer from "./components/Footer";
import Projects from "./components/Projects";
import AllProjects from "./components/AllProjects";
import ProjectDetails from "./components/ProjectDetails";
import Journey from "./components/Journey";

function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <Router>
      <ScrollToTop />
      <Analytics />
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#111111] text-neutral-900 dark:text-neutral-100 transition-colors duration-300">
        <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
        <div className="max-w-[750px] mx-auto w-[92%] flex-grow flex flex-col">
          <main className="px-2 pb-16 flex-grow">
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Hero isDark={isDark} />
                    <Projects />
                    <Journey />
                  </>
                }
              />
              <Route path="/projects" element={<AllProjects />} />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route path="/blogs" element={<Blogs />} />
            </Routes>
          </main>

          <div className="px-2">
            <Quote />
            <Footer />
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;