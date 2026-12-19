import { getThemeColor } from "../../../utils/themeColors";

export const CHART_COLOR_TOKENS = [
  "primary",
  "secondary",
  "tertiary",
  "winner",
  "loser",
  "chart-blue",
  "chart-mint",
  "chart-coral",
  "chart-magenta",
  "chart-cyan",
  "chart-purple",
  "chart-teal",
  "chart-gray",
  "chart-brown",
  "chart-orchid",
  "chart-olive",
];

export const getChartOptions = () => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top",
      labels: {
        color: getThemeColor("on-surface-variant"),
        font: { family: "Lexend", weight: "600" },
      },
    },
  },
  scales: {
    y: {
      reverse: true,
      ticks: { color: getThemeColor("on-surface-variant") },
      grid: { color: getThemeColor("on-surface-variant", 0.1) },
    },
    x: {
      ticks: { color: getThemeColor("on-surface-variant") },
      grid: { color: getThemeColor("on-surface-variant", 0.1) },
    },
  },
});


export const CHART_DIMENSIONS = {
  BASE_WIDTH: 700, // Base min-width when more than 5 labels
  EXTRA_UNIT: 20, // Additional pixels per label beyond 5
  THRESHOLD_LABELS: 5, // Threshold for applying responsive width
};
