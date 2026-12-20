import PropTypes from "prop-types";
import ThemeToggleButton from "../components/ThemeToggleButton";
const LoginRegisterLayout = ({ children }) => {
  return (
    <main className="relative flex flex-grow items-center justify-center overflow-hidden px-6 py-12">
      <div className="absolute right-4 top-4 z-20">
        <ThemeToggleButton />
      </div>
      <div className="relative z-10 w-full max-w-md">{children}</div>
    </main>
  );
};

LoginRegisterLayout.propTypes = {
  children: PropTypes.node.isRequired,
};
export default LoginRegisterLayout;
