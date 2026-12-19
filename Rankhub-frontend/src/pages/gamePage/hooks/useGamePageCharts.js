import { buildPositionChartModel } from "../utils/gamePageCharts";
import { useTheme } from "../../../context/ThemeContext";

const useGamePageCharts = ({ historicos, gameId }) => {
  useTheme();
  const positionChartModel = buildPositionChartModel({ historicos, gameId });

  return {
    positionChartModel,
  };
};

export default useGamePageCharts;
