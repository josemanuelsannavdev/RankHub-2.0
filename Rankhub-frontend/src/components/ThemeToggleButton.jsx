import { useTheme } from "../context/ThemeContext";

const ThemeToggleButton = () => {
  const { theme, toggleTheme } = useTheme();
  const isDarkTheme = theme === "dark";
  const label = isDarkTheme ? "Activar modo claro" : "Activar modo oscuro";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="flex items-center justify-center p-2 rounded-full hover:bg-slate-200 dark:hover:bg-on-surface/10 transition-colors"
    >
      <span aria-hidden="true" className="material-symbols-outlined">
        {isDarkTheme ? "light_mode" : "dark_mode"}
      </span>
    </button>
  );
};

export default ThemeToggleButton;
