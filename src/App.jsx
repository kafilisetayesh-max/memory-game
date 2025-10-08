import Game from "./Game";
import { ThemeProvider } from "./ThemeContext";
import ThemeToggle from "./ThemeToggle";
function App() {
  return (
    <ThemeProvider>
      <ThemeToggle className="toggle-container" />
      <Game />
    </ThemeProvider>
  );
}

export default App;
