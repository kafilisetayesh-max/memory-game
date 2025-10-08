import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const ThemeToggle = () => {
  const { dark, changingTheme } = useContext(ThemeContext);
  var themeBtn = " backdrop-blur-l theme-btn-container";
  return (
    <div className={themeBtn}>
      <button className="theme-btn" onClick={changingTheme}>
        {dark ? "🌞" : "🌙"}
      </button>
    </div>
  );
};

export default ThemeToggle;
