import { useEffect, useState } from "react";
import "./App.css";
import Game from "../components/Game.jsx";

export default function App() {
  const [images, setImages] = useState([]);
  const [clickedImages, setClickedImages] = useState([]);
  const [score, setScore] = useState({ current: 0, highest: 0 });
  const [reset, setReset] = useState(1);
  useEffect(() => {
    fetch("https://api.opendota.com/api/heroStats")
      .then((res) => res.json())
      .then((data) => {
        const shuffled = data.sort(() => Math.random() - 0.5);
        const tempImages = shuffled.slice(0, 12).map((hero) => ({
          name: hero.localized_name,
          img: `https://cdn.dota2.com/${hero.img}`,
          id: hero.id,
        }));
        setImages(tempImages);
        console.log(tempImages);
      });
  }, [reset]);

  function shuffleImages() {
    const shuffled = [...images];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setImages(shuffled);
  }

  function updateHighestScore(currentScore) {
    if (currentScore > score.highest) {
      setScore({ ...score, highest: currentScore });
    }
  }

  function updateScore(key) {
    setScore((prevScore) => {
      if (clickedImages.includes(key)) {
        setClickedImages([]);
        return {
          current: 0,
          highest: Math.max(prevScore.highest, prevScore.current),
        };
      } else {
        setClickedImages((prev) => [...prev, key]);
        return {
          ...prevScore,
          current: prevScore.current + 1,
        };
      }
    });
  }

  function changeSet() {
    setReset((prev) => prev + 1);
    setClickedImages([]);
    setScore({ current: 0, highest: score.highest });
  }

  return (
    <>
      <h1>Memory Card Game</h1>
      <h2>Score: {score.current}</h2>
      <h2>Highscore: {score.highest}</h2>
      <Game
        images={images}
        shuffleImages={shuffleImages}
        updateScore={updateScore}
      />
      <button onClick={changeSet}>Change Set</button>;
    </>
  );
}
