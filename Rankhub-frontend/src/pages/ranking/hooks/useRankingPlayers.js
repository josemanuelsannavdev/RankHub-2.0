import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useRanking } from "../../../context/RankingContext";
import { useToast } from "../../../context/ToastContext";
import { getUserMessageFromApiError } from "../../../services/apiError";
import { getMyPlayers } from "../../../services/playerApi";

export const useRankingPlayers = () => {
  const { id: rankingId } = useParams();
  const navigate = useNavigate();
  const { currentRanking } = useRanking();
  const { error: showError } = useToast();

  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchRankingPlayers = async () => {
      setLoading(true);

      try {
        if (!rankingId) {
          navigate("/mainPage");
          return;
        }

        const response = await getMyPlayers(rankingId);

        if (isMounted) {
          setPlayers(response.data || []);
        }
      } catch (error) {
        console.error("Error fetching ranking players:", error);
        showError(
          getUserMessageFromApiError(error, "No se pudo cargar el ranking."),
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchRankingPlayers();

    return () => {
      isMounted = false;
    };
  }, [navigate, rankingId, showError]);

  const sortedPlayers = useMemo(
    () =>
      players.toSorted((a, b) => {
        const pointsDifference = (b.points || 0) - (a.points || 0);
        if (pointsDifference !== 0) {
          return pointsDifference;
        }

        const aGamesPlayed = a.gamesPlayed || 0;
        const bGamesPlayed = b.gamesPlayed || 0;
        const aWinRate = aGamesPlayed > 0 ? (a.gamesWon || 0) / aGamesPlayed : 0;
        const bWinRate = bGamesPlayed > 0 ? (b.gamesWon || 0) / bGamesPlayed : 0;
        if (aWinRate !== bWinRate) {
          return bWinRate - aWinRate;
        }

        const aLoseRate = aGamesPlayed > 0 ? (a.gamesLost || 0) / aGamesPlayed : 0;
        const bLoseRate = bGamesPlayed > 0 ? (b.gamesLost || 0) / bGamesPlayed : 0;
        return aLoseRate - bLoseRate;
      }),
    [players],
  );

  const podiumPlayers = useMemo(
    () => sortedPlayers.slice(0, 3),
    [sortedPlayers],
  );
  const restPlayers = useMemo(() => sortedPlayers.slice(3), [sortedPlayers]);

  const rankingTitle = useMemo(() => {
    const hasMatchingRankingContext =
      String(currentRanking?.id) === String(rankingId);

    if (hasMatchingRankingContext && currentRanking?.name) {
      return currentRanking.name;
    }

    if (rankingId) {
      return `Ranking ${rankingId}`;
    }

    return "Ranking";
  }, [currentRanking?.id, currentRanking?.name, rankingId]);

  const handlePlayerCreated = useCallback((newPlayer) => {
    setPlayers((currentPlayers) => {
      const withoutDuplicate = currentPlayers.filter(
        (player) => String(player.id) !== String(newPlayer.id),
      );

      return [...withoutDuplicate, newPlayer];
    });
  }, []);

  return {
    loading,
    rankingTitle,
    podiumPlayers,
    restPlayers,
    handlePlayerCreated,
  };
};
