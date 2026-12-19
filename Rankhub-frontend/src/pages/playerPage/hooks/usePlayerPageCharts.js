import {
  buildDuelChartModel,
  buildPositionChartModel,
} from "../utils/playerPageCharts";
import { useTheme } from "../../../context/ThemeContext";

const usePlayerPageCharts = ({ historicos, playerId }) => {
  useTheme();
  const positionChartModel = buildPositionChartModel({ historicos, playerId });
  const duelChartModel = buildDuelChartModel({ historicos, playerId });

  return {
    positionChartModel,
    duelChartModel,
  };
};

export default usePlayerPageCharts;