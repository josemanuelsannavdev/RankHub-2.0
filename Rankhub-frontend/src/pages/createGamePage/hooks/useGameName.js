import { useCallback, useState } from "react";
import { useRanking } from "../../../context/RankingContext";
import { useToast } from "../../../context/ToastContext";
import { getUserMessageFromApiError } from "../../../services/apiError";
import { createGameName, updateGameName } from "../../../services/gameApi";

export const useGameName = (
  onClose,
  onGameNameCreated,
  gameName,
  onGameNameUpdated,
) => {
  const gameNameId = gameName?.id;
  const isEditMode = gameNameId != null;
  const [name, setName] = useState(gameName?.name ?? "");
  const { currentRanking } = useRanking();
  const {
    success: showSuccess,
    error: showError,
    warning: showWarning,
  } = useToast();

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      if (!name.trim()) {
        showWarning("Please complete all fields.");
        return;
      }

      try {
        if (isEditMode) {
          await updateGameName(gameNameId, { name: name.trim() });
          onGameNameUpdated?.({ id: gameNameId, name: name.trim() });
          showSuccess("Game name updated successfully.");
        } else {
          const newGame = await createGameName({
            name: name.trim(),
            rankingId: currentRanking?.id,
          });
          onGameNameCreated?.(newGame.data);
          showSuccess("Game name created successfully.");
        }

        onClose();
      } catch (requestError) {
        console.error(
          isEditMode
            ? "Error al editar el nombre del juego:"
            : "Error al añadir nombre del juego:",
          requestError,
        );
        showError(
          getUserMessageFromApiError(
            requestError,
            isEditMode
              ? "No se pudo actualizar el nombre del juego."
              : "Error al añadir el juego. Intenta nuevamente.",
          ),
        );
      }
    },
    [
      name,
      currentRanking?.id,
      onClose,
      onGameNameCreated,
      gameNameId,
      isEditMode,
      onGameNameUpdated,
      showError,
      showSuccess,
      showWarning,
    ],
  );

  return {
    name,
    setName,
    handleSubmit,
  };
};
