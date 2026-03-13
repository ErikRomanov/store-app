import { useState } from "react";
import "./App.css";
import Book from "./components/Book";
import { Counter } from "./components/Counter/Counter";
import Example from "./components/Example";
import GoldPriceCalculator from "./components/GoldPriceCalculator";
import Greeting from "./components/Greeting/Greeting";
import Hero from "./components/Hero/Hero";
import { ProfileCard } from "./components/ProfileCard/ProfileCard";
import SpaceMission from "./components/SpaceMission";
import Tool from "./components/Tool/Tool";

const bookProps = {
  avatar:
    "https://upload.wikimedia.org/wikipedia/commons/5/51/1984_first_edition_cover.jpg",
  author: "George Orwell",
  year: 1948,
  title: "1984",
};

function App() {
  const [toggle, setToggle] = useState(true);

  const handleToggle = () => {
    setToggle((prev) => !prev);
  };

  return (
    <>
      <h1>Hello React</h1>
      <button type="button" onClick={handleToggle}>
        Toggle example
      </button>
      {toggle && <Example />}

   
      <Tool />
      <Greeting name="John" />
      <Greeting name="Bob" />
      <Greeting name="Ioann" age={20} />
      <Hero />
      <Counter />

      <SpaceMission />
      <SpaceMission />

      <GoldPriceCalculator />

      <Book {...bookProps} />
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
