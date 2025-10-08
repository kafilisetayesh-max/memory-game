import Card from "./Card";
import React, { useEffect, useState } from "react";

import card1 from "./assets/card1.jpg";
import card2 from "../src/assets/card2.jpg";
import card3 from "../src/assets/card3.jpg";
import card4 from "../src/assets/card4.jpg";
import card5 from "../src/assets/card5.jpg";
import card6 from "../src/assets/card6.jpg";

function Game() {
  const [cardsState, setCardsState] = useState([]);
  const [firstSelected, setFirstSelected] = useState(null);
  const [secondSelected, setSecondSelected] = useState(null);
  const [turns, setTurns] = useState(0);
  const [stopFlip, setStopFlip] = useState(false);
  const [win, setWin] = useState(0);

  const cards = [
    { image: card1, matched: false },
    { image: card2, matched: false },
    { image: card3, matched: false },
    { image: card4, matched: false },
    { image: card5, matched: false },
    { image: card6, matched: false },
  ];

  const Shuffling = () => {
    setTimeout(() => {
      const ShuffleCards = [...cards, ...cards]
        .sort(() => Math.random() - 0.5)
        .map((card) => ({ ...card, id: Math.random() }));
      setCardsState(ShuffleCards);
      setTurns(0);
      setFirstSelected(null);
      setSecondSelected(null);
      setWin(0);
    }, 500);
  };

  function handleSelection(card) {
    firstSelected ? setSecondSelected(card) : setFirstSelected(card);
  }
  useEffect(() => {
    if (firstSelected && secondSelected) {
      setTurns((prev) => prev + 1);
      setStopFlip(true);
      if (
        firstSelected.image === secondSelected.image &&
        firstSelected.id !== secondSelected.id
      ) {
        setCardsState((prevCards) => {
          return prevCards.map((unit) => {
            if (unit.image === firstSelected.image) {
              return { ...unit, matched: true };
            } else {
              return unit;
            }
          });
        });
        setWin((prevWinning) => prevWinning + 1);
        resetTurn();
      } else {
        setTimeout(() => {
          setFirstSelected(null);
          setSecondSelected(null);
        }, 900);
      }
    }
  }, [firstSelected, secondSelected]);

  function resetTurn() {
    setFirstSelected(null);
    setSecondSelected(null);
    setStopFlip(false);
    setTurns((prevTurn) => prevTurn + 1);
  }

  useEffect(() => {
    Shuffling();
  }, []);

  return (
    <div className="row-container">
      <div className="container">
        <section className="memory-game">
          {cardsState.map((card) => (
            <Card
              key={card.id}
              card={card}
              handleSelection={handleSelection}
              isFlipped={
                card === firstSelected ||
                card === secondSelected ||
                card.matched === true
              }
              stopflip={stopFlip}
            />
          ))}
        </section>
      </div>
      <div className="rest-container">
        <div className="header">
          <h1>Memory Card Game</h1>
          <button className="new-game-btn" onClick={Shuffling}>
            new game
          </button>
        </div>

        <div className="winning">
          {win === 6 ? <p>you won in {turns} moves !</p> : <p>turns:{turns}</p>}
        </div>
      </div>
    </div>
  );
}

export default Game;
