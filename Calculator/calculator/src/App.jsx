
import styles from "./App.module.css";

function App() {
  

  return (
      <div className={styles.calculatorContainer}>
      <input id="display"  type="text" />
      <div id ="buttonsContainer">
        <button>C</button>
      </div>
    </div>
  )
}

export default App;

