import PropTypes from "prop-types";
import "../styles/login/login.css";
import ThemeToggleButton from "../components/ThemeToggleButton";
const LoginRegisterLayout = ({ children }) => {
  return (
    <main className="main-container">
      <div className="absolute right-4 top-4 z-20">
        <ThemeToggleButton />
      </div>
      <div className="main-content">{children}</div>
    </main>
  );
};

LoginRegisterLayout.propTypes = {
  children: PropTypes.node.isRequired,
};
export default LoginRegisterLayout;
