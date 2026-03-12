import "./App.css";
import { Counter } from "./components/Counter/Counter";
import Greeting from "./components/Greeting/Greeting";
import Hero from "./components/Hero/Hero";
import { ProfileCard } from "./components/ProfileCard/ProfileCard";
import Tool from "./components/Tool/Tool";

function App() {
  return (
    <>
      <h1>Hello React</h1>
      <Tool />
      <Greeting name="John" />
      <Greeting name="Bob" />
      <Greeting name="Ioann" age={20} />
      <Hero />

      <Counter />
      <ProfileCard
        name="John Dawson"
        avatar="https://old.lva.virginia.gov/public/dvb/images/DawsonJohn_StMemin.jpg"
        description="Fake person"
      />
    </>
  );
}

export default App;

// Hero - внутри section
// Buy our unique product!

// SPA single page application
