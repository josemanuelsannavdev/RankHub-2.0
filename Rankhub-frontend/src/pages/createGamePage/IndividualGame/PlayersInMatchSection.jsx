import PlayerCard from "./PlayerCard";
import PropTypes from "prop-types";
import { usePlayerList } from "../hooks/usePlayerList";


function PlayersInMatchSection({
  title,
  players,
  onPlayersChange,
  onPlayerDelete,
  sharedPositions,
  pointsByPosition,
  onPositionPointsChange,
  onPlayerPositionChange,
}) {
  const { orderedPlayers, movePlayer, deletePlayer } = usePlayerList(
    players,
    onPlayersChange,
    onPlayerDelete,
  );
  const positionGroups = sharedPositions
    ? Array.from({ length: orderedPlayers.length }, (_, index) => {
        const position = index + 1;
        return {
          position,
          players: orderedPlayers.filter(
            (player) => (Number(player.position) || 1) === position,
          ),
        };
      })
    : [];

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4 px-1">
        <h2 className="text-sm font-bold uppercase tracking-widest text-primary">
          {title}
        </h2>
        <span className="text-xs font-medium text-slate-400">
          Total: {orderedPlayers.length}
        </span>
      </div>

      {sharedPositions ? (
        <div className="space-y-3">
          {positionGroups.map(({ position, players: playersAtPosition }) => (
            <section
              key={position}
              className="rounded-2xl border border-on-surface/10 bg-on-surface/5 p-3"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-sm">Posición {position}</h3>
                  <p className="text-xs text-slate-400">
                    {playersAtPosition.length} jugador
                    {playersAtPosition.length === 1 ? "" : "es"}
                  </p>
                </div>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                  Puntuación
                  <input
                    type="number"
                    min="0"
                    step="1"
                    aria-label={`Puntuación para la posición ${position}`}
                    className="w-20 rounded-lg border border-on-surface/10 bg-on-surface/5 px-2 py-2 text-right text-on-surface"
                    value={
                      pointsByPosition[position] ??
                      Math.max(0, orderedPlayers.length - position)
                    }
                    onChange={(event) =>
                      onPositionPointsChange?.(position, event.target.value)
                    }
                  />
                </label>
              </div>
              <div className="space-y-2">
                {playersAtPosition.length === 0 ? (
                  <p className="py-2 text-center text-xs text-slate-500">
                    Sin jugadores
                  </p>
                ) : (
                  playersAtPosition.map((player, index) => (
                    <PlayerCard
                      key={player.id ?? `${player.name}-${index}`}
                      name={player.name}
                      position={position}
                      avatarUrl={player.avatarUrl}
                      showPoints={false}
                      onMoveUp={() =>
                        onPlayerPositionChange?.(player, position - 1)
                      }
                      onMoveDown={() =>
                        onPlayerPositionChange?.(player, position + 1)
                      }
                      onDelete={() =>
                        deletePlayer(orderedPlayers.indexOf(player))
                      }
                      canMoveUp={position > 1}
                      canMoveDown={position < orderedPlayers.length}
                    />
                  ))
                )}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {orderedPlayers.map((player, index) => {
            const position = index + 1;
            const points = Math.max(0, orderedPlayers.length - position);

            return (
              <PlayerCard
                key={player.id ?? `${player.name}-${index}`}
                name={player.name}
                points={points}
                position={position}
                avatarUrl={player.avatarUrl}
                onMoveUp={() => movePlayer(index, index - 1)}
                onMoveDown={() => movePlayer(index, index + 1)}
                onDelete={() => deletePlayer(index)}
                canMoveUp={index > 0}
                canMoveDown={index < orderedPlayers.length - 1}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

PlayersInMatchSection.propTypes = {
  title: PropTypes.string.isRequired,
  players: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      name: PropTypes.string.isRequired,
      points: PropTypes.number,
      avatarUrl: PropTypes.string,
      position: PropTypes.number,
    }),
  ).isRequired,
  onPlayersChange: PropTypes.func,
  onPlayerDelete: PropTypes.func,
  sharedPositions: PropTypes.bool,
  pointsByPosition: PropTypes.objectOf(
    PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  ),
  onPositionPointsChange: PropTypes.func,
  onPlayerPositionChange: PropTypes.func,
};

PlayersInMatchSection.defaultProps = {
  onPlayersChange: undefined,
  onPlayerDelete: undefined,
  sharedPositions: false,
  pointsByPosition: {},
  onPositionPointsChange: undefined,
  onPlayerPositionChange: undefined,
};

export default PlayersInMatchSection;
