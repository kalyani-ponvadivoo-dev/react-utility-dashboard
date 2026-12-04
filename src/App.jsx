import Counter from "./components/counter";
import Random from "./components/random";
import "./App.css";


function App() {
  return (
    <div className="container">
      <h1>React Utility Dashboard</h1>

      <div className="dashboard">
        <div className="card">
          <Counter />
        </div>

        <div className="card">
          <Random />
        </div>
      </div>
    </div>
  );
}

export default App;