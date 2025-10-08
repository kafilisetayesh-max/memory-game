import backImg from "./assets/back.jpg";

function Card({ card, handleSelection, isFlipped, stopflip }) {
  function handleClickCard() {
    handleSelection(card);
  }

  return (
    <div className="card p-4 rounded shadow max-w-md">
      <div className={isFlipped ? "flipped" : ""} onClick={handleClickCard}>
        <img className="front-face" src={card.image} />
        <img
          className="hover:rotate-x-10 -rotate-y-30  back-face"
          src={backImg}
          onClick={() => {
            if (!stopflip) handleSelection(card);
          }}
        />
      </div>
    </div>
  );
}

export default Card;
