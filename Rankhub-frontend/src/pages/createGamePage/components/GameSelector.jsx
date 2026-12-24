import PropTypes from "prop-types";
import GameNameFormModal from "./GameNameFormModal";
import { useGameSelector } from "../hooks/useGameSelector";

function GameSelector({ options, value, onGameChange }) {
  const {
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
  } = useGameSelector(options, value, onGameChange);

  return (
    <div className="mt-8">
      <label
        htmlFor="create-game-selector"
        className="text-sm font-semibold text-slate-400 mb-2 block px-1"
      >
        Select a Game
      </label>
      <div className="flex gap-3">
        <div className="flex-1 relative group">
          <select
            id="create-game-selector"
            value={selectedGameName}
            onChange={handleGameChange}
            className="w-full appearance-none rounded-2xl border border-on-surface/10 bg-on-surface/5 py-4 pl-4 pr-12 text-sm font-semibold text-on-surface transition-all duration-200 hover:bg-on-surface/10 hover:border-on-surface/20 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40"
            style={{ colorScheme: "dark" }}
          >
            <option value="" className="bg-background-dark text-on-surface">
              Select a game
            </option>
            {isLoading && (
              <option className="bg-background-dark text-on-surface">
                Loading options...
              </option>
            )}
            {!isLoading && visibleGameNames.length === 0 && (
              <option className="bg-background-dark text-on-surface">
                No games available
              </option>
            )}
            {!isLoading &&
              visibleGameNames.map((option) => (
                <option
                  key={option.id ?? option.name}
                  value={option.name}
                  className="bg-background-dark text-on-surface"
                >
                  {option.name}
                </option>
              ))}
          </select>
        </div>
        <button
          type="button"
          className="bg-on-surface/10 hover:bg-on-surface/20 p-4 rounded-xl flex items-center justify-center border border-on-surface/10 transition-colors"
          onClick={handleClickAddGame}
        >
          <span className="material-symbols-outlined text-primary">
            add_circle
          </span>
        </button>
        <button
          type="button"
          className="bg-on-surface/10 hover:bg-on-surface/20 p-4 rounded-xl flex items-center justify-center border border-on-surface/10 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          onClick={handleOpenEditModal}
          disabled={selectedGameRecord?.id == null}
          aria-label="Editar nombre del juego seleccionado"
          title={
            selectedGameRecord?.id == null
              ? "No se puede editar este nombre de juego"
              : "Editar nombre del juego"
          }
        >
          <span className="material-symbols-outlined text-primary">edit</span>
        </button>
      </div>
      {(modalGameNameOpen || modalEditGameNameOpen) && (
        <GameNameFormModal
          onClose={
            modalEditGameNameOpen ? handleCloseEditModal : handleCloseModal
          }
          onGameNameCreated={handleGameNameCreated}
          onGameNameUpdated={handleGameNameUpdated}
          gameName={
            modalEditGameNameOpen && selectedGameRecord?.id != null
              ? selectedGameRecord
              : undefined
          }
        />
      )}
    </div>
  );
}

GameSelector.propTypes = {
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  value: PropTypes.string,
  onGameChange: PropTypes.func,
};

GameSelector.defaultProps = {
  value: "",
  onGameChange: undefined,
};

export default GameSelector;
