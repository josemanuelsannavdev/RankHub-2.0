import { getThemeColor } from "../../../utils/themeColors";

const POSITION_COLOR_TOKENS = ["primary", "secondary", "tertiary"];

const getPositionBarColors = () =>
  POSITION_COLOR_TOKENS.map((token) => getThemeColor(token, 0.8));

const getPositionBorderColors = () =>
  POSITION_COLOR_TOKENS.map((token) => getThemeColor(token, 0.3));

const createStandardBarChartOptions = () => ({
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        stepSize: 1,
      },
    },
  },
  plugins: {
    legend: {
      position: "top",
      labels: {
        usePointStyle: true,
        pointStyle: "rect",
        padding: 16,
        font: {
          size: 13,
        },
      },
    },
  },
});

const buildPositionCounts = (historicos, gameId) => {
  const validHistoricos = Array.isArray(historicos) ? historicos : [];


  const allPlayers = validHistoricos
    .flatMap((h) => h.players || [])
    .reduce((acc, player) => {
      if (!acc[player.playerId]) {
        acc[player.playerId] = [];
      }

      acc[player.playerId].push(player);

      return acc;
    }, {});
  const filteredPlayersGrouped = Object.fromEntries(
    Object.entries(allPlayers).filter(([_, games]) =>
      games.some((game) => game.obtainedPoints !== null),
    ),
  );


  const numJugadores = Object.keys(filteredPlayersGrouped).length;

  const posiciones = new Array(numJugadores).fill(0);


  const puntosPorJugador = Object.entries(filteredPlayersGrouped).map(
    ([playerId, games]) => ({
      playerId,
      playerName: games[0].playerName,
      puntos: games.reduce(
        (total, game) => total + (game.obtainedPoints ?? 0),
        0,
      ),
    }),
  );

  puntosPorJugador.sort((a, b) => b.puntos - a.puntos);
  const playersNames = puntosPorJugador.map((p) => p.playerName);

  puntosPorJugador.forEach((p, index) => {
    posiciones[index] = p.puntos;
  });
  return { numJugadores, playersNames, posiciones };
};

export const buildPositionChartModel = ({ historicos, playerId }) => {
  const { numJugadores,playersNames, posiciones } = buildPositionCounts(
    historicos,
    playerId,
  );
  const labels = Array.from(
    { length: numJugadores },
    (_, index) => `${playersNames[index] || "Player " + (index + 1)}`,
  );
  const positionBarColors = getPositionBarColors();
  const positionBorderColors = getPositionBorderColors();
  const extraBarsCount = Math.max(posiciones.length - positionBarColors.length, 0);

  return {
    data: {
      labels,
      datasets: [
        {
          label: "Total points",
          data: posiciones,
          borderColor: [
            ...positionBorderColors,
            ...new Array(extraBarsCount).fill(getThemeColor("chart-extra", 0.3)),
          ],
          backgroundColor: [
            ...positionBarColors,
            ...new Array(extraBarsCount).fill(getThemeColor("chart-extra", 0.8)),
          ],
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    },
    options: createStandardBarChartOptions(),
  };
};
