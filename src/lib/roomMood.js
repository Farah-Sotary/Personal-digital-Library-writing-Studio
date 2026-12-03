export const MOODS = {
  dawn: {
    label: "Dawn",
    icon: "dawn",
    sky: ["#f6c9a4", "#d99a8b", "#7b7396"],
    beam: "#ffd6b0",
    beamOpacity: 0.26,
    starOpacity: 0,
  },
  day: {
    label: "Day",
    icon: "day",
    sky: ["#a8cfe0", "#c9e2e6", "#eaeedd"],
    beam: "#fff4dc",
    beamOpacity: 0.34,
    starOpacity: 0,
  },
  dusk: {
    label: "Dusk",
    icon: "dusk",
    sky: ["#e59a72", "#9a6486", "#3f3968"],
    beam: "#ffb888",
    beamOpacity: 0.32,
    starOpacity: 0.3,
  },
  night: {
    label: "Night",
    icon: "night",
    sky: ["#0b1530", "#132039", "#1d2a46"],
    beam: "#a9c4ff",
    beamOpacity: 0.13,
    starOpacity: 1,
  },
};

export const WEATHER = {
  clear: { label: "Clear", beam: 1, veil: 0 },
  clouds: { label: "Cloudy", beam: 0.68, veil: 0.16 },
  rain: { label: "Rain", beam: 0.5, veil: 0.3 },
  fog: { label: "Foggy", beam: 0.42, veil: 0.4 },
  snow: { label: "Snow", beam: 0.62, veil: 0.24 },
};