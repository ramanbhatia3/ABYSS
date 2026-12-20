const LightsToggle = ({ enabled, onToggle }) => (
  <button
    type="button"
    className="lights-toggle"
    aria-pressed={enabled}
    onClick={onToggle}
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Z" />
      <path d="M12 6.25v11.5M6.25 12h11.5" />
    </svg>
    <span>{enabled ? "Lights on" : "Lights off"}</span>
  </button>
);

export default LightsToggle;
