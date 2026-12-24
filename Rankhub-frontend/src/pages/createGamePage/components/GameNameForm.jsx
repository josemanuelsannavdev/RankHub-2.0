import FormInput from "../../../components/FormInput";
import SubmitButton from "../../../components/SubmitButton";
import CancelButton from "../../../components/CancelButton";
import PropTypes from "prop-types";
import { useGameName } from "../hooks/useGameName";

const GameNameForm = ({
  onClose,
  onGameNameCreated,
  onGameNameUpdated,
  gameName,
}) => {
  const isEditMode = gameName?.id != null;
  const { name, setName, handleSubmit } = useGameName(
    onClose,
    onGameNameCreated,
    gameName,
    onGameNameUpdated,
  );

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex-1 overflow-y-auto px-6 py-2 space-y-6">
        <FormInput
          label="Nombre del juego"
          type="text"
          placeholder="Ej: FIFA 2023"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="p-6 space-y-3 bg-gradient-to-t from-background-dark to-transparent">
        <SubmitButton
          text={isEditMode ? "Edit Name" : "Create Name"}
          fullWidth
        />
        <CancelButton text="Cancel" fullWidth onClick={onClose} />
      </div>
    </form>
  );
};

GameNameForm.propTypes = {
  onClose: PropTypes.func.isRequired,
  onGameNameCreated: PropTypes.func,
  onGameNameUpdated: PropTypes.func,
  gameName: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
  }),
};
export default GameNameForm;
