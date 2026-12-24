
import { useState, useEffect, useCallback } from "react";
import { useRanking } from "../../../context/RankingContext";
import { buildParticipantsPayload } from "../utils/participantPayloadBuilder";


export const useIndividualGameForm = (onFormDataChange) => {
  const [players, setPlayers] = useState([]);
  const [gameName, setGameName] = useState("");
  const [sharedPositions, setSharedPositions] = useState(false);
  const [pointsByPosition, setPointsByPosition] = useState({});
  const [modalPlayerOpen, setModalPlayerOpen] = useState(false);
  const [modalGuestOpen, setModalGuestOpen] = useState(false);
  const { currentRanking } = useRanking();

  // Update parent when players or game name changes
  useEffect(() => {
    if (onFormDataChange) {
      const participants = buildParticipantsPayload(players, {
        sharedPositions,
        pointsByPosition,
      });
      onFormDataChange({
        name: gameName,
        participants,
        rankingId: currentRanking?.id,
      });
    }
  }, [
    currentRanking?.id,
    gameName,
    onFormDataChange,
    players,
    pointsByPosition,
    sharedPositions,
  ]);

  const handleClickAddPlayer = useCallback(() => {
    setModalPlayerOpen(true);
  }, []);

  const handlePlayerAdded = useCallback(
    (selectedPlayer) => {
      const normalizedPlayer = {
        ...selectedPlayer,
        ...(sharedPositions ? { position: 1 } : {}),
        avatarUrl: selectedPlayer?.avatarUrl || selectedPlayer?.image,
      };

      setPlayers((currentPlayers) => {
        const withoutDuplicate = currentPlayers.filter(
          (player) => String(player.id) !== String(normalizedPlayer.id),
        );
        return [...withoutDuplicate, normalizedPlayer];
      });
    },
    [sharedPositions],
  );

  const handleClickAddGuest = useCallback(() => {
    setModalGuestOpen(true);
  }, []);

  const handleGuestAdded = useCallback((guestName) => {
    const trimmedName = guestName.trim();
    if (!trimmedName) return;

    const guestPlayer = {
      id: `guest-${Date.now()}`,
      name: `Guest: ${trimmedName}`,
      isGuest: true,
      ...(sharedPositions ? { position: 1 } : {}),
    };

    setPlayers((currentPlayers) => [...currentPlayers, guestPlayer]);
    setModalGuestOpen(false);
  }, [sharedPositions]);

  const handlePlayerDeleted = useCallback(
    (deletedPlayer) => {
      setPlayers((currentPlayers) => {
        const nextPlayers = currentPlayers.filter((player) => {
          if (player?.id != null && deletedPlayer?.id != null) {
            return String(player.id) !== String(deletedPlayer.id);
          }
          return player.name !== deletedPlayer?.name;
        });

        return sharedPositions
          ? nextPlayers.map((player) => ({
              ...player,
              position: Math.min(
                nextPlayers.length,
                Math.max(1, Number(player.position) || 1),
              ),
            }))
          : nextPlayers;
      });
    },
    [sharedPositions],
  );

  const handlePlayersChange = useCallback((nextPlayers) => {
    setPlayers(nextPlayers);
  }, []);

  const handleToggleSharedPositions = useCallback(() => {
    if (sharedPositions) {
      setPlayers((currentPlayers) =>
        currentPlayers
          .toSorted(
            (a, b) =>
              (Number(a.position) || 1) - (Number(b.position) || 1),
          )
          .map((player) => {
            const nextPlayer = { ...player };
            delete nextPlayer.position;
            return nextPlayer;
          }),
      );
    } else {
      setPlayers((currentPlayers) =>
        currentPlayers.map((player) => ({ ...player, position: 1 })),
      );
    }

    setSharedPositions((currentMode) => !currentMode);
  }, [sharedPositions]);

  const handlePlayerPositionChange = useCallback((playerToUpdate, position) => {
    setPlayers((currentPlayers) =>
      currentPlayers.map((player) => {
        const isSamePlayer =
          player?.id != null && playerToUpdate?.id != null
            ? String(player.id) === String(playerToUpdate.id)
            : player.name === playerToUpdate?.name;
        return isSamePlayer ? { ...player, position } : player;
      }),
    );
  }, []);

  const handlePositionPointsChange = useCallback((position, points) => {
    setPointsByPosition((currentPoints) => ({
      ...currentPoints,
      [position]: points === "" ? "" : Number(points),
    }));
  }, []);

  return {
    players,
    gameName,
    sharedPositions,
    pointsByPosition,
    setGameName,
    modalPlayerOpen,
    setModalPlayerOpen,
    modalGuestOpen,
    setModalGuestOpen,
    handleClickAddPlayer,
    handlePlayerAdded,
    handleClickAddGuest,
    handleGuestAdded,
    handlePlayerDeleted,
    handlePlayersChange,
    handleToggleSharedPositions,
    handlePlayerPositionChange,
    handlePositionPointsChange,
  };
};
