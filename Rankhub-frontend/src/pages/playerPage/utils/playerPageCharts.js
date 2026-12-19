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

const buildPositionCounts = (historicos, playerId) => {
  const validHistoricos = Array.isArray(historicos) ? historicos : [];

  const numJugadores =
    validHistoricos.length > 0
      ? Math.max(
          ...validHistoricos.map((historico) =>
            Array.isArray(historico.players) ? historico.players.length : 0,
          ),
        )
      : 0;

  const posiciones = new Array(numJugadores).fill(0);

  for (const historico of validHistoricos) {
    if (historico?.type === "DUEL_GAME" || !Array.isArray(historico?.players)) {
      continue;
    }

    const playersMap = new Map(
      historico.players.map((p) => [p.playerId, p]),
    );

    const playerInGame = playersMap.get(playerId);
    const position = playerInGame?.position;

    if (
      typeof position === "number" &&
      position >= 1 &&
      position <= numJugadores
    ) {
      posiciones[position - 1] += 1;
    }
  }

  return { numJugadores, posiciones };
};

export const buildPositionChartModel = ({ historicos, playerId }) => {
  const { numJugadores, posiciones } = buildPositionCounts(historicos, playerId);
  const labels = Array.from(
    { length: numJugadores },
    (_, index) => `Position ${index + 1}`,
  );
  const positionBarColors = getPositionBarColors();
  const positionBorderColors = getPositionBorderColors();
  const extraBarsCount = Math.max(posiciones.length - positionBarColors.length, 0);

  return {
    data: {
      labels,
      datasets: [
        {
          label: "Times in Position",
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

const extractDuelParticipants = (historico, currentPlayerId) => {
  if (historico?.type !== "DUEL_GAME" || !Array.isArray(historico?.players)) {
    return null;
  }

  const playerInDuel = historico.players.find(
    (participant) => participant.playerId === currentPlayerId && participant.obtainedPoints !== null,
  );


  if (!playerInDuel) {
    return null;
  }

  const winner = historico.players.find((participant) => participant.obtainedPoints > 0);
  const loser = historico.players.find((participant) => participant.obtainedPoints < 0);


  if (!winner || !loser) {
    return null;
  }

  const isPlayerWinner = winner.playerId === currentPlayerId;
  const opponentName = isPlayerWinner ? loser.playerName : winner.playerName;

  return {
    isPlayerWinner,
    opponentName: opponentName || "Desconocido",
  };
};

const updateOpponentRecord = (opponents, opponentName, isWin) => {
  const existingOpponent = opponents.find(
    (opponent) => opponent.nombre === opponentName,
  );

  if (existingOpponent) {
    if (isWin) {
      existingOpponent.ganadas += 1;
    } else {
      existingOpponent.perdidas += 1;
    }

    return;
  }

  opponents.push({
    nombre: opponentName,
    ganadas: isWin ? 1 : 0,
    perdidas: isWin ? 0 : 1,
  });
};

const buildOpponentRecords = (historicos, currentPlayerId) => {
  const opponents = [];
  const duelHistoricos = Array.isArray(historicos)
    ? historicos.filter((historico) => historico?.type === "DUEL_GAME")
    : [];

  for (const historico of duelHistoricos) {
    const duelData = extractDuelParticipants(historico, currentPlayerId);
    if (duelData) {
      updateOpponentRecord(opponents, duelData.opponentName, duelData.isPlayerWinner);
    }
  }

  return opponents;
};

export const buildDuelChartModel = ({ historicos, playerId }) => {
  const opponents = buildOpponentRecords(historicos, playerId);

  if (opponents.length === 0) {
    return null;
  }

  const labels = opponents.map((opponent) => opponent.nombre);
  const wins = opponents.map((opponent) => opponent.ganadas);
  const losses = opponents.map((opponent) => opponent.perdidas);

  const totalDueles = opponents.reduce(
    (accumulator, opponent) => accumulator + opponent.ganadas + opponent.perdidas,
    0,
  );
  const ganadosTotales = opponents.reduce(
    (accumulator, opponent) => accumulator + opponent.ganadas,
    0,
  );
  const perdidosTotales = opponents.reduce(
    (accumulator, opponent) => accumulator + opponent.perdidas,
    0,
  );

  return {
    data: {
      labels,
      datasets: [
        {
          label: "Wins",
          data: wins,
          backgroundColor: getThemeColor("winner", 0.7),
          borderColor: getThemeColor("winner"),
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: "Losses",
          data: losses,
          backgroundColor: getThemeColor("loser", 0.7),
          borderColor: getThemeColor("loser"),
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    },
    options: createStandardBarChartOptions(),
    stats: {
      totalDueles,
      ganadosTotales,
      perdidosTotales,
    },
  };
};