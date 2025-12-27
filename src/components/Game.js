import { useState } from "react";
const choices = ["Rock", "Paper", "Scissors"];

function Game() {
  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [score, setScore] = useState(0);

  const handleClick = (choice) => {
    const computer = choices[Math.floor(Math.random() * choices.length)];
    setUserChoice(choice);
    setComputerChoice(computer);

    if (choice === computer) {
      setResult("It's a Tie");
    } else if (
      (choice === "Rock" && computer === "Scissors") ||
      (choice === "Paper" && computer === "Rock") ||
      (choice === "Scissors" && computer === "Paper")
    ) {
      setResult("You Win");
      setScore(score + 1);
    } else {
      setResult("You Lose!");
      setScore(score - 1);
    }
  };
  return (
    <div className="app-container">
      <h1>Rock - Paper - Scissors</h1>
      <div className="buttons-container">
        {choices.map((choice) => (
          <button key={choice} onClick={() => handleClick(choice)}>
            {choice}
          </button>
        ))}
      </div>
      {result && (
        <div className="result-container">
          <p>
            Your Choice: <strong>{userChoice}</strong>
          </p>
          <p>
            Computer Choice: <strong>{computerChoice}</strong>
          </p>
          <h2>{result}</h2>
        </div>
      )}
      <div className="score-container">
        <p>Score: {score}</p>
      </div>
    </div>
  );
}

export default Game;
