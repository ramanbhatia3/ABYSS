import { useCallback, useEffect } from "react";
import { easterEggConfig } from "./config";
import AnglerEyes from "./AnglerEyes";
import TreasureChest from "./TreasureChest";
import KrakenMode from "./KrakenMode";
import BiolumBurst from "./BiolumBurst";
import BottleNote from "./BottleNote";
import KonamiSea from "./KonamiSea";
import IdleJellyfish from "./IdleJellyfish";
import ConsoleMessage from "./ConsoleMessage";

const LOG_KEY = "abyss-captains-log";

const EasterEggRegistry = () => {
  const discover = useCallback((id) => {
    let current;
    try {
      current = JSON.parse(localStorage.getItem(LOG_KEY) ?? "[]");
    } catch {
      current = [];
    }
    if (!Array.isArray(current) || current.includes(id)) {
      return;
    }
    try {
      localStorage.setItem(LOG_KEY, JSON.stringify([...current, id]));
      window.dispatchEvent(
        new CustomEvent("abyss-discovery", { detail: { id } }),
      );
    } catch {
      // Discovery remains available for this session.
    }
  }, []);

  useEffect(() => {
    window.__abyssDiscover = discover;
    window.__abyssResetLog = () => {
      try {
        localStorage.removeItem(LOG_KEY);
        window.dispatchEvent(new CustomEvent("abyss-discovery-reset"));
      } catch {
        // Reset is still applied to current state.
      }
    };
    return () => {
      delete window.__abyssDiscover;
      delete window.__abyssResetLog;
    };
  }, [discover]);

  return (
    <>
      {easterEggConfig.anglerEyes && <AnglerEyes discover={discover} />}
      {easterEggConfig.treasureChest && <TreasureChest discover={discover} />}
      {easterEggConfig.krakenMode && <KrakenMode discover={discover} />}
      {easterEggConfig.biolumBurst && <BiolumBurst discover={discover} />}
      {easterEggConfig.bottleNote && <BottleNote discover={discover} />}
      {easterEggConfig.konamiSea && <KonamiSea discover={discover} />}
      {easterEggConfig.idleJellyfish && <IdleJellyfish discover={discover} />}
      {easterEggConfig.consoleMessage && <ConsoleMessage />}
    </>
  );
};

export default EasterEggRegistry;
