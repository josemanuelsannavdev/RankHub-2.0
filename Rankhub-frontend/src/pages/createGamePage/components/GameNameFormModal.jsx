import PropTypes from "prop-types";
import Modal from "../../../components/Modal";
import GameNameForm from "./GameNameForm";

function GameNameFormModal({
  onClose,
  onGameNameCreated,
  onGameNameUpdated,
  gameName,
}) {
  const isEditMode = gameName?.id != null;

  return (
    <Modal
      title={isEditMode ? "Editar nombre del juego" : "Crear nombre de juego"}
      description={
        isEditMode
          ? "Modifica el nombre del juego y las partidas asociadas de este ranking."
          : "Introduce el nombre del nuevo juego que quieres añadir al ranking."
      }
    >
      <GameNameForm
        onClose={onClose}
        onGameNameCreated={onGameNameCreated}
        onGameNameUpdated={onGameNameUpdated}
        gameName={gameName}
      />
    </Modal>
  );
}

GameNameFormModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  onGameNameCreated: PropTypes.func,
  onGameNameUpdated: PropTypes.func,
  gameName: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
  }),
};
export default GameNameFormModal;
