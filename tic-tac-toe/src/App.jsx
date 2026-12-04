import "./App.css";
import TicTacToe from "./components/tictactoe3/TicTacToe";

function App() {
  return (
    <>
      <TicTacToe />
      <TicTacToe size={5} />
    </>
  );
}

export default App;
