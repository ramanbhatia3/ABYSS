import { useEffect, useState } from "react";
import { readDiscoveryLog } from "../easter-eggs/config";

const species = {
  "angler-1": "Angler eyes I",
  "angler-2": "Angler eyes II",
  "angler-3": "Angler eyes III",
  "angler-4": "Angler eyes IV",
  "angler-5": "Angler eyes V",
  "angler-badge": "Deep-caught badge",
  treasure: "Pearl chest",
  kraken: "Kraken",
  biolum: "Bioluminescent swarm",
  bottle: "Bottle note",
  konami: "Synthwave eel",
  idle: "Idle jellyfish",
};

const DiscoveryLog = () => {
  const [open, setOpen] = useState(false);
  const [found, setFound] = useState(readDiscoveryLog);

  useEffect(() => {
    const refresh = () => setFound(readDiscoveryLog());
    const handleDiscovery = () => refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("abyss-discovery", handleDiscovery);
    window.addEventListener("abyss-discovery-reset", handleDiscovery);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("abyss-discovery", handleDiscovery);
      window.removeEventListener("abyss-discovery-reset", handleDiscovery);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  const reset = () => {
    window.__abyssResetLog?.();
    setFound([]);
  };

  return (
    <aside className="discovery-log">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="captains-log-panel"
        onClick={() => setOpen((current) => !current)}
      >
        Captain’s Log · {found.length}
      </button>
      {open && (
        <div
          id="captains-log-panel"
          role="region"
          aria-label="Captain's Log"
        >
          <p>DISCOVERED SPECIES</p>
          {found.length === 0 ? (
            <span>No signals logged.</span>
          ) : (
            found.map((id) => <span key={id}>{species[id] ?? id}</span>)
          )}
          <button type="button" onClick={reset}>Reset log</button>
        </div>
      )}
    </aside>
  );
};

export default DiscoveryLog;
