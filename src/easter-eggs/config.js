export const easterEggConfig = {
  anglerEyes: true,
  treasureChest: true,
  krakenMode: true,
  biolumBurst: true,
  bottleNote: true,
  konamiSea: true,
  idleJellyfish: true,
  consoleMessage: true,
};

export const readDiscoveryLog = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem("abyss-captains-log") ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};
