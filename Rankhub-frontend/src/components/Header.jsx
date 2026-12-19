

import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import ThemeToggleButton from "./ThemeToggleButton";

function Header({ title = "RankHub" }) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b border-slate-200 dark:border-on-surface/5">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Volver"
          className="flex items-center justify-center p-2 rounded-full hover:bg-slate-200 dark:hover:bg-on-surface/10 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>

        <h1 className="text-xl font-bold tracking-tight">{title}</h1>
      </div>
      <ThemeToggleButton />
    </header>
  );
}

Header.propTypes = {
  title: PropTypes.string,
};

export default Header;