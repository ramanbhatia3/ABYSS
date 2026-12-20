import { useCallback, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { projectsList } from "../data/portfolio";
import { useFocusTrap } from "../hooks/useFocusTrap";

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 5l14 14M19 5 5 19" />
  </svg>
);

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M14 4h6v6M20 4l-9 9M18 13v7H4V6h7" />
  </svg>
);

const SonarReport = ({ project: suppliedProject, onClose, routeMode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const reportRef = useRef(null);
  const project =
    suppliedProject ?? projectsList.find((item) => item.id === id);
  const ReportContainer = routeMode ? motion.main : motion.section;

  const closeReport = useCallback(() => {
    if (onClose) {
      onClose();
    } else {
      navigate("/");
    }
  }, [navigate, onClose]);

  useFocusTrap({
    open: Boolean(project),
    containerRef: reportRef,
    onEscape: closeReport,
  });

  if (!project) {
    return <Navigate replace to="/lost-at-sea" />;
  }

  return (
    <ReportContainer
      ref={reportRef}
      id={routeMode ? "main-content" : undefined}
      tabIndex={routeMode ? -1 : undefined}
      layoutId={`project-report-${project.id}`}
      className={`sonar-report ${routeMode ? "sonar-report-route" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`report-title-${project.id}`}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.32 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeReport();
        }
      }}
    >
      <div className="sonar-report-grid">
        <div className="sonar-report-copy">
          <p className="zone-kicker">SONAR REPORT / {project.id.toUpperCase()}</p>
          <h1 id={`report-title-${project.id}`}>{project.title}</h1>
          <p className="sonar-report-tagline">{project.tagline}</p>
          <p className="sonar-report-description">{project.description}</p>

          <div className="sonar-report-stack">
            <span>TECH STACK</span>
            <div>
              {project.techStack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          <div className="sonar-report-links">
            <a href={project.liveLink} target="_blank" rel="noreferrer">
              <ExternalIcon />
              Live demo
            </a>
            <a href={project.githubLink} target="_blank" rel="noreferrer">
              <ExternalIcon />
              GitHub
            </a>
          </div>
        </div>

        <div className="sonar-report-preview">
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            loading="lazy"
          />
          <span>LIVE SIGNAL / VERIFIED ASSET</span>
        </div>
      </div>

      <button
        type="button"
        className="sonar-report-close"
        onClick={closeReport}
        aria-label="Close sonar report"
      >
        <CloseIcon />
        Close
      </button>
    </ReportContainer>
  );
};

export default SonarReport;
