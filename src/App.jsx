import React, { useState, useEffect } from "react";

// --- IMPORTANT INSTRUCTIONS FOR YOUR IMAGES ---
// Uncomment these lines and add your images inside `src/assets` to use personal photos
import sumit from "./assets/sumit.jpg";
import anuj from "./assets/anuj.jpg";
import anmol from "./assets/anmol.jpg";
import guddi from "./assets/guddi.jpg";
import rishu from "./assets/rishu.jpg";
import riya from "./assets/riya.jpg";
import poo from "./assets/poo.jpg";
import roshan from "./assets/roshan.jpg";
import alok from "./assets/alok.jpg";
import sonu from "./assets/sonu.jpg";
import rohit from "./assets/rohit.jpg";
import gautam from "./assets/gautam.jpg";
import ankit from "./assets/ankit.jpg";
import sakshi from "./assets/sakshi.jpg";
import prince from "./assets/prince.jpg";
import vicky from "./assets/vicky.jpg";
import amit from "./assets/amit.jpg";
import piyush from "./assets/piyush.jpg";
import bholu from "./assets/bholu.jpg";
import suraj from "./assets/suraj.jpg";

// --- Helper Functions ---
// --- Helper Functions ---
const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
    .toString()
    .padStart(2, "0")}`;
};

// --- Card Data ---
// const allCardImages = [
//   // ... (your existing 15 placeholder URLs)
//   'https://placehold.co/128x128/818cf8/ffffff?text=Sumit',
//   'https://placehold.co/128x128/a78bfa/ffffff?text=Anuj',
//   'https://placehold.co/128x128/f472b6/ffffff?text=Anmol',
//   'https://placehold.co/128x128/fb923c/ffffff?text=Guddi',
//   'https://placehold.co/128x128/facc15/ffffff?text=Rishu',
//   'https://placehold.co/128x128/4ade80/ffffff?text=Riya',
//   'https://placehold.co/128x128/34d399/ffffff?text=Gautam',
//   'https://placehold.co/128x128/2dd4bf/ffffff?text=Rohit',
//   'https://placehold.co/128x128/60a5fa/ffffff?text=Vicky',
//   'https://placehold.co/128x128/c084fc/ffffff?text=Sonu',
//   'https://placehold.co/128x128/f87171/ffffff?text=Ankit',
//   'https://placehold.co/128x128/6ee7b7/ffffff?text=Roshan',
//   'https://placehold.co/128x128/93c5fd/ffffff?text=Alok',
//   'https://placehold.co/128x128/fdba74/ffffff?text=Sakshi',
//   'https://placehold.co/128x128/d8b4fe/ffffff?text=Prince',
//   // NEW: Added 5 more placeholders to make 20 total
//   'https://placehold.co/128x128/fca5a5/ffffff?text=P',
//   'https://placehold.co/128x128/9ca3af/ffffff?text=Q',
//   'https://placehold.co/128x128/6ee7b7/ffffff?text=R',
//   'https://placehold.co/128x128/fde047/ffffff?text=S',
//   'https://placehold.co/128x128/a5b4fc/ffffff?text=T',
// ];

// --- Step 2: When using real images, add your new imports to this array ---
const allCardImages = [
  sumit,
  anuj,
  anmol,
  guddi,
  rishu,
  riya,
  poo,
  roshan,
  alok,
  sonu,
  rohit,
  gautam,
  ankit,
  sakshi,
  prince,
  vicky,
  amit,
  piyush,
  bholu,
  suraj, // NEW: Add new images here
];

// NEW: Updated difficulty settings to include an "Expert" level
const difficultySettings = {
  easy: { pairs: 6, label: "Easy" },
  medium: { pairs: 10, label: "Medium" },
  hard: { pairs: 15, label: "Hard" },
  expert: { pairs: 20, label: "Expert" },
};

const generateCards = (difficulty) => {
  const { pairs } = difficultySettings[difficulty];
  const selectedImages = allCardImages.slice(0, pairs);
  const duplicatedImages = [...selectedImages, ...selectedImages];
  return shuffleArray(duplicatedImages).map((image, index) => ({
    id: index,
    image: image,
    isFlipped: false,
    isMatched: false,
  }));
};

// --- Card Component ---
const Card = ({ card, onCardClick }) => {
  const cardInnerClass = `relative w-full h-full text-center transition-transform duration-500 transform-style-3d ${
    card.isFlipped || card.isMatched ? "rotate-y-180" : ""
  }`;

  return (
    <div
      className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 perspective-1000 cursor-pointer"
      onClick={() => onCardClick(card.id)}
    >
      <div className={cardInnerClass}>
        {/* Front Side */}
        <div className="absolute w-full h-full backface-hidden rounded-lg bg-indigo-500 flex items-center justify-center shadow-lg overflow-hidden">
          <span className="text-3xl sm:text-4xl font-black text-indigo-300 opacity-25 -rotate-12 select-none">
            sumit
          </span>
        </div>
        {/* Back Side */}
        <div className="absolute w-full h-full backface-hidden rounded-lg bg-white flex items-center justify-center shadow-lg rotate-y-180">
          <img
            src={card.image}
            alt="Card Face"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [difficulty, setDifficulty] = useState(null);

  const [highScores, setHighScores] = useState(() => {
    try {
      const saved = localStorage.getItem("memoryMatchHighScores");
      return saved
        ? JSON.parse(saved)
        : { easy: null, medium: null, hard: null, expert: null };
    } catch {
      return { easy: null, medium: null, hard: null, expert: null };
    }
  });

  useEffect(() => {
    localStorage.setItem("memoryMatchHighScores", JSON.stringify(highScores));
  }, [highScores]);

  // Timer
  useEffect(() => {
    let timer;
    if (gameStarted && !gameOver) {
      timer = setInterval(() => setTime((t) => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [gameStarted, gameOver]);

  // Check for matches
  useEffect(() => {
    if (flippedCards.length === 2) {
      setIsChecking(true);
      const [firstId, secondId] = flippedCards;
      const first = cards.find((c) => c.id === firstId);
      const second = cards.find((c) => c.id === secondId);

      if (first.image === second.image) {
        setCards((prev) =>
          prev.map((c) =>
            c.id === firstId || c.id === secondId
              ? { ...c, isMatched: true }
              : c
          )
        );
        resetFlippedCards();
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId
                ? { ...c, isFlipped: false }
                : c
            )
          );
          resetFlippedCards();
        }, 1000);
      }
      setMoves((m) => m + 1);
    }
  }, [flippedCards, cards]);

  // Game Over check
  useEffect(() => {
    if (cards.length > 0 && cards.every((c) => c.isMatched)) {
      setGameOver(true);
      setGameStarted(false);
      if (
        difficulty &&
        (highScores[difficulty] === null || moves < highScores[difficulty])
      ) {
        setHighScores((prev) => ({ ...prev, [difficulty]: moves }));
      }
    }
  }, [cards, difficulty, moves, highScores]);

  const handleCardClick = (id) => {
    if (!gameStarted && !gameOver) setGameStarted(true);
    const clickedCard = cards.find((c) => c.id === id);
    if (
      isChecking ||
      flippedCards.length === 2 ||
      clickedCard.isFlipped ||
      clickedCard.isMatched
    )
      return;
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isFlipped: true } : c))
    );
    setFlippedCards((prev) => [...prev, id]);
  };

  const resetFlippedCards = () => {
    setFlippedCards([]);
    setIsChecking(false);
  };

  const handleDifficultySelect = (level) => {
    setDifficulty(level);
    setCards(generateCards(level));
    setMoves(0);
    setTime(0);
    setFlippedCards([]);
    setGameStarted(false);
    setGameOver(false);
    setIsChecking(false);
  };

  const handleGoBack = () => {
    setDifficulty(null);
    setCards([]);
    setGameStarted(false);
    setGameOver(false);
    setTime(0);
    setMoves(0);
  };

  const handleNewGame = () => {
    setDifficulty(null);
    setCards([]);
    setMoves(0);
    setTime(0);
    setFlippedCards([]);
    setGameStarted(false);
    setGameOver(false);
    setIsChecking(false);
  };

  // NEW: Added a grid layout for the "Expert" level
  const gridClasses = {
    easy: "grid grid-cols-4 gap-2 sm:gap-4",
    medium: "grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-4",
    hard: "grid grid-cols-5 sm:grid-cols-6 gap-2 sm:gap-3",
    expert: "grid grid-cols-5 sm:grid-cols-8 gap-1 sm:gap-2",
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 font-sans transition-all duration-500">
      <div className="flex items-center justify-center text-center mb-6 w-full max-w-4xl relative">
        {difficulty && (
          <button
            onClick={handleGoBack}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-gray-700 hover:bg-gray-600 text-white font-bold p-2 rounded-full text-xl leading-none h-10 w-10 flex items-center justify-center transition-transform transform hover:scale-110 z-50"
            aria-label="Back to difficulty selection"
          >
            &larr;
          </button>
        )}
        <div className="flex-grow">
          <h1 className="text-4xl sm:text-5xl font-bold text-indigo-400">
            Memory Match
          </h1>
          {!difficulty && (
            <p className="text-gray-400 mt-2">Select a difficulty to start!</p>
          )}
        </div>
      </div>

      {/* Difficulty Selection or Game Board */}
      {!difficulty ? (
        <div className="bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col space-y-4 w-full max-w-sm animate-fade-in-up">
          <h2 className="text-2xl font-semibold text-center text-white mb-4">
            Choose Difficulty
          </h2>
          {Object.keys(difficultySettings).map((level) => (
            <button
              key={level}
              onClick={() => handleDifficultySelect(level)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 sm:py-3 sm:px-8 rounded-lg text-base sm:text-lg transition-transform transform hover:scale-105 capitalize"
            >
              {difficultySettings[level].label} (
              {difficultySettings[level].pairs} pairs)
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className="flex items-center space-x-4 sm:space-x-6 mb-6 bg-gray-800 p-3 rounded-lg shadow-inner w-full max-w-md justify-around animate-fade-in-up">
            <div className="text-base sm:text-lg text-center">
              Moves
              <br />
              <span className="font-bold text-lg sm:text-xl text-indigo-300">
                {moves}
              </span>
            </div>
            <div className="text-base sm:text-lg text-center">
              Time
              <br />
              <span className="font-bold text-lg sm:text-xl text-indigo-300">
                {formatTime(time)}
              </span>
            </div>
            <div className="text-base sm:text-lg text-center">
              Best
              <br />
              <span className="font-bold text-lg sm:text-xl text-indigo-300">
                {highScores[difficulty] || "-"}
              </span>
            </div>
          </div>

          <div className={`${gridClasses[difficulty]} animate-fade-in-up`}>
            {cards.map((card) => (
              <Card key={card.id} card={card} onCardClick={handleCardClick} />
            ))}
          </div>

          {gameOver && (
            <div className="bg-gray-800 rounded-lg p-6 sm:p-8 text-center shadow-2xl animate-fade-in-up mt-8 w-full max-w-sm">
              <h2 className="text-3xl font-bold text-green-400 mb-2">
                You Won!
              </h2>
              {moves === highScores[difficulty] && (
                <p className="text-yellow-400 font-bold mb-4">
                  New High Score!
                </p>
              )}
              <p className="text-gray-300 mb-6">
                You matched all pairs in {formatTime(time)} with {moves} moves.
              </p>
              <button
                onClick={handleNewGame}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105"
              >
                New Game
              </button>
            </div>
          )}
        </>
      )}

      <style jsx global>{`
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
