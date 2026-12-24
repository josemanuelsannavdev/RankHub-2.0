import GameSelector from "../components/GameSelector";
import ParticipantActions from "../components/ParticipantActions";
import PlayersInMatchSection from "./PlayersInMatchSection";
import PlayerSelectModal from "../components/PlayerSelectModal";
import GuestPlayerModal from "../components/GuestPlayerModal";
import PropTypes from "prop-types";
import { useIndividualGameForm } from "../hooks/useIndividualGameForm";


function IndividualGameForm({ onFormDataChange }) {
  const {
    players,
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
  } = useIndividualGameForm(onFormDataChange);

  return (
    <>
      <GameSelector onGameChange={setGameName} />
      <ParticipantActions
        primaryAction={{
          icon: "person_add",
          label: "Add Player",
          onClick: handleClickAddPlayer,
        }}
        secondaryAction={{
          icon: "group_add",
          label: "Add Guest",
          onClick: handleClickAddGuest,
        }}
      />
      <button
        type="button"
        className={`mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
          sharedPositions
            ? "border-primary/40 bg-primary/15 text-primary"
            : "border-on-surface/10 bg-on-surface/5 text-slate-400 hover:bg-on-surface/10"
        }`}
        onClick={handleToggleSharedPositions}
        aria-pressed={sharedPositions}
      >
        <span className="material-symbols-outlined text-lg">
          {sharedPositions ? "format_list_numbered" : "group"}
        </span>
        {sharedPositions
          ? "Desactivar posiciones compartidas"
          : "Permitir posiciones compartidas"}
      </button>
      {sharedPositions && (
        <p className="mt-2 px-1 text-xs text-slate-400">
          Los jugadores nuevos empiezan en la posición 1. Usa las flechas para
          moverlos una posición; pueden compartir posición y puntuación.
        </p>
      )}
      <PlayersInMatchSection
        title="Players in Game"
        players={players}
        onPlayersChange={handlePlayersChange}
        onPlayerDelete={handlePlayerDeleted}
        sharedPositions={sharedPositions}
        pointsByPosition={pointsByPosition}
        onPositionPointsChange={handlePositionPointsChange}
        onPlayerPositionChange={handlePlayerPositionChange}
      />
      {modalPlayerOpen && (
        <PlayerSelectModal
          onClose={() => setModalPlayerOpen(false)}
          onPlayerAdded={handlePlayerAdded}
          selectedPlayerIds={players.map((player) => String(player.id))}
        />
      )}
      {modalGuestOpen && (
        <GuestPlayerModal
          onClose={() => setModalGuestOpen(false)}
          onGuestAdded={handleGuestAdded}
        />
      )}
    </>
  );
}

IndividualGameForm.propTypes = {
  onFormDataChange: PropTypes.func,
};

IndividualGameForm.defaultProps = {
  onFormDataChange: undefined,
};

export default IndividualGameForm;
