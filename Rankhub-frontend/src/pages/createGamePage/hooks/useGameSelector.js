import { useCallback, useEffect, useMemo, useState } from "react";
import { useRanking } from "../../../context/RankingContext";
import { getGameNames } from "../../../services/gameApi";

const getGameNameValue = (game) => {
  if (typeof game === "string") {
    return game;
  }

  if (game && typeof game === "object" && typeof game.name === "string") {
    return game.name;
  }

  return "";
};

const getGameNameRecord = (game) => {
  const name = getGameNameValue(game);
  if (!name) {
    return null;
  }

  return {
    id:
      typeof game === "object" && game !== null
        ? (game.id ?? game.gameNameId ?? game.gamesNamesId ?? null)
        : null,
    name,
  };
};

const sortGameNames = (gameNames) =>
  gameNames.toSorted((a, b) =>
    a.name.localeCompare(b.name, "es", { sensitivity: "base" }),
  );

export const useGameSelector = (options, value, onGameChange) => {
  const [gameNames, setGameNames] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { currentRanking } = useRanking();
  const [modalGameNameOpen, setModalGameNameOpen] = useState(false);
  const [modalEditGameNameOpen, setModalEditGameNameOpen] = useState(false);
  const [internalSelectedGameName, setInternalSelectedGameName] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchGameNames = async () => {
      setIsLoading(true);

      try {
        const response = await getGameNames(currentRanking?.id);

        const nextGameNames = Array.isArray(response?.data)
          ? response.data.flatMap((item) => {
              const record = getGameNameRecord(item);
              return record ? [record] : [];
            })
          : [];

        setGameNames(sortGameNames(nextGameNames));
      } catch (error) {
        if (!isMounted) {
          return;
        }

        console.error("Error al cargar juegos para el selector:", error);
        setGameNames([]);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchGameNames();

    return () => {
      isMounted = false;
    };
  }, [currentRanking?.id]);

  const visibleGameNames = useMemo(() => {
    const source = gameNames.length > 0 ? gameNames : options || [];

    return gameNames.length > 0
      ? source
      : sortGameNames(
          source.flatMap((item) => {
            const record = getGameNameRecord(item);
            return record ? [record] : [];
          }),
        );
  }, [gameNames, options]);

  const selectedGameName = value || internalSelectedGameName;
  const selectedGameRecord = visibleGameNames.find(
    (gameName) => gameName.name === selectedGameName,
  );

  useEffect(() => {
    if (value) {
      setInternalSelectedGameName(value);
      return;
    }

    if (!internalSelectedGameName && visibleGameNames.length > 0) {
      const firstGameName = visibleGameNames[0].name;
      setInternalSelectedGameName(firstGameName);

      if (onGameChange) {
        onGameChange(firstGameName);
      }
    }
  }, [internalSelectedGameName, onGameChange, value, visibleGameNames]);

  const handleClickAddGame = useCallback(() => {
    setModalGameNameOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalGameNameOpen(false);
  }, []);

  const handleOpenEditModal = useCallback(() => {
    setModalEditGameNameOpen(true);
  }, []);

  const handleCloseEditModal = useCallback(() => {
    setModalEditGameNameOpen(false);
  }, []);

  const handleGameNameCreated = useCallback(
    (newGame) => {
      const newGameRecord = getGameNameRecord(newGame);

      if (!newGameRecord) {
        return;
      }

      setGameNames((currentGameNames) => {
        const withoutDuplicate = currentGameNames.filter(
          (gameName) =>
            gameName.name !== newGameRecord.name &&
            (newGameRecord.id == null ||
              String(gameName.id) !== String(newGameRecord.id)),
        );

        return sortGameNames([...withoutDuplicate, newGameRecord]);
      });
      setInternalSelectedGameName(newGameRecord.name);
      onGameChange?.(newGameRecord.name);
    },
    [onGameChange],
  );

  const handleGameNameUpdated = useCallback(
    (updatedGame) => {
      const updatedRecord = getGameNameRecord(updatedGame);
      if (!updatedRecord) {
        return;
      }

      const currentRecord = visibleGameNames.find(
        (gameName) => gameName.name === selectedGameName,
      );
      setGameNames((currentGameNames) => {
        let updatedExistingRecord = false;
        const nextGameNames = currentGameNames.map((gameName) => {
          const matchesRecord =
            (updatedRecord.id != null &&
              String(gameName.id) === String(updatedRecord.id)) ||
            (currentRecord?.id == null &&
              gameName.name === currentRecord?.name);

          if (matchesRecord) {
            updatedExistingRecord = true;
            return { ...gameName, ...updatedRecord };
          }
          return gameName;
        });

        if (!updatedExistingRecord) {
          nextGameNames.push(updatedRecord);
        }

        return sortGameNames(nextGameNames);
      });
      setInternalSelectedGameName(updatedRecord.name);
      onGameChange?.(updatedRecord.name);
    },
    [onGameChange, selectedGameName, visibleGameNames],
  );

  const handleGameChange = useCallback(
    (event) => {
      const nextGameName = event.target.value;
      setInternalSelectedGameName(nextGameName);

      if (onGameChange) {
        onGameChange(nextGameName);
      }
    },
    [onGameChange],
  );

  return {
    visibleGameNames,
    isLoading,
    modalGameNameOpen,
    modalEditGameNameOpen,
    selectedGameName,
    selectedGameRecord,
    handleClickAddGame,
    handleCloseModal,
    handleOpenEditModal,
    handleCloseEditModal,
    handleGameChange,
    handleGameNameCreated,
    handleGameNameUpdated,
  };
};
