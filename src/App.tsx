import "./App.css";

import Greeting from "./components/greetings";
import Counter from "./components/count";

function App() {
  return (
    <>
      <section id="center">
        <Greeting name="Alice" />
        <Counter />
      </section>
    </>
  );
}

export default App;
