import { Component, useEffect, useRef, useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import AllProjects from "./components/AllProjects";
import AmbientLife from "./components/AmbientLife";
import Blogs from "./components/Blogs";
import DepthGrading from "./components/DepthGrading";
import DepthHud from "./components/DepthHud";
import HadalZone from "./components/HadalZone";
import Intro from "./components/Intro";
import LightsToggle from "./components/LightsToggle";
import MidnightZone from "./components/MidnightZone";
import SonarNav from "./components/SonarNav";
import SurfaceZone from "./components/SurfaceZone";
import SunlightZone from "./components/SunlightZone";
import TrenchZone from "./components/TrenchZone";
import TwilightZone from "./components/TwilightZone";
import SonarReport from "./components/SonarReport";
import PressureLayer from "./components/PressureLayer";
import { projectsList } from "./data/portfolio";

const LostAtSea = ({ lightsOn, onToggleLights }) => (
  <div className="abyss-depth lost-at-sea-shell" data-lights={lightsOn ? "on" : "off"}>
    <LightsToggle
      enabled={lightsOn}
      onToggle={onToggleLights}
    />
    <main id="main-content" tabIndex={-1} className="lost-at-sea">
      <p>404 / SIGNAL LOST</p>
      <h1>Lost at sea.</h1>
      <p>This depth has no charted route.</p>
      <a href="/">Return to the surface</a>
    </main>
  </div>
);

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="lost-at-sea" role="alert">
          <p>SONAR SIGNAL LOST</p>
          <h1>Signal interrupted.</h1>
          <p>A runtime fault stopped the descent.</p>
          <button type="button" onClick={() => window.location.reload()}>
            Reload
          </button>
        </main>
      );
    }
    return this.props.children;
  }
}

const RouteTitle = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/") {
      document.title = "ABYSS — Ramandeep Bhatia";
      return;
    }
    if (location.pathname === "/projects") {
      document.title = "Projects — ABYSS";
      return;
    }
    if (location.pathname.startsWith("/projects/")) {
      const projectId = location.pathname.split("/")[2];
      const project = projectsList.find((item) => item.id === projectId);
      document.title = project
        ? `${project.title} — ABYSS`
        : "404 — ABYSS";
      return;
    }
    document.title = "404 — ABYSS";
  }, [location.pathname]);

  return null;
};

function App() {
  const [lightsOn, setLightsOn] = useState(false);
  const pageRef = useRef(null);

  return (
    <AppErrorBoundary>
      <Router>
        <RouteTitle />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Routes>
        <Route
          path="/"
          element={
            <DepthGrading
              lightsOn={lightsOn}
              pageRef={pageRef}
              className="abyss-stage-two"
            >
              <LightsToggle
                enabled={lightsOn}
                onToggle={() => setLightsOn((current) => !current)}
              />
              <Intro />
              <AmbientLife />
              <PressureLayer />
              <main id="main-content" tabIndex={-1} ref={pageRef}>
                <SurfaceZone />
                <SunlightZone />
                <TwilightZone />
                <MidnightZone />
                <TrenchZone />
                <HadalZone />
              </main>
              <DepthHud pageRef={pageRef} />
              <SonarNav />
            </DepthGrading>
          }
        />
        <Route path="/projects" element={<AllProjects />} />
        <Route
          path="/projects/:id"
          element={<SonarReport routeMode />}
        />
        <Route path="/blogs" element={<Blogs />} />
        <Route
          path="*"
          element={
            <LostAtSea
              lightsOn={lightsOn}
              onToggleLights={() => setLightsOn((current) => !current)}
            />
          }
        />
        </Routes>
      </Router>
    </AppErrorBoundary>
  );
}

export default App;
