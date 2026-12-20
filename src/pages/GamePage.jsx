
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button.jsx";
import GameBoard, { CELL_COUNT } from "../components/game/GameBoard.jsx";
import GameHeader from "../components/game/GameHeader.jsx";
import { readResults } from "../gameResults.js";

const ROUND_SECONDS = 15;
const STARTING_TARGET = 16;

export default function GamePage({ savedBest, setCompletedResults }) {
  const navigate = useNavigate();

  const [targetColor, setTargetColor] = useState("green");

  const [game, setGame] = useState({
    score: 0,
    targetCell: STARTING_TARGET,
    secondsLeft: ROUND_SECONDS,
    deadline: null,
  });

  const { deadline } = game;
  const isPlaying = deadline !== null;
  const isFinished = game.secondsLeft === 0;

  function playStartSound() {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    const audioContext = new AudioContextClass();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    const now = audioContext.currentTime;

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(523.25, now);
    oscillator.frequency.setValueAtTime(659.25, now + 0.12);

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.36);

    oscillator.onended = () => {
      audioContext.close();
    };
  }

  useEffect(() => {
    if (deadline === null) return;

    const timerId = window.setInterval(() => {
      const secondsLeft = Math.max(
        0,
        Math.ceil((deadline - performance.now()) / 1000)
      );

      setGame((currentGame) => {
        if (
          currentGame.deadline !== deadline ||
          currentGame.secondsLeft === secondsLeft
        ) {
          return currentGame;
        }

        return {
          ...currentGame,
          secondsLeft,
          deadline: secondsLeft === 0 ? null : deadline,
        };
      });
    }, 100);

    return () => window.clearInterval(timerId);
  }, [deadline]);

  useEffect(() => {
    if (!isFinished) return;

    const storedBest = readResults()?.personalBest ?? 0;

    setCompletedResults((previousRound) => ({
      finalScore: game.score,
      personalBest: Math.max(
        game.score,
        previousRound?.personalBest ?? savedBest,
        storedBest
      ),
    }));

    navigate("/results", { replace: true });
  }, [game.score, isFinished, navigate, savedBest, setCompletedResults]);

  function startGame() {
    playStartSound();

    setGame({
      score: 0,
      targetCell: STARTING_TARGET,
      secondsLeft: ROUND_SECONDS,
      deadline: performance.now() + ROUND_SECONDS * 1000,
    });
  }

  function hitTarget(cellNumber) {
    const hitTime = performance.now();

    let nextTarget = Math.floor(Math.random() * (CELL_COUNT - 1)) + 1;

    if (nextTarget >= cellNumber) {
      nextTarget += 1;
    }

    setGame((currentGame) => {
      if (
        currentGame.deadline === null ||
        hitTime >= currentGame.deadline ||
        currentGame.targetCell !== cellNumber
      ) {
        return currentGame;
      }

      return {
        ...currentGame,
        score: currentGame.score + 20,
        targetCell: nextTarget,
      };
    });
  }

  let status = "Ready";
  if (isPlaying) status = "Playing";
  if (isFinished) status = "Round over";

  return (
    <section className="mx-auto grid max-w-5xl items-start gap-3 py-5 sm:gap-8 sm:py-14 lg:grid-cols-[1fr_0.73fr] lg:gap-x-14">
      <div className="flex flex-wrap items-center justify-between gap-2 lg:col-start-2 lg:row-start-1 lg:flex-col lg:items-start lg:gap-3 lg:self-end">
        <h1 tabIndex={-1} className="font-display text-[1.75rem] leading-tight font-black tracking-tight sm:text-5xl lg:order-2">
          Game board
        </h1>
        <p role="status" className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-pulse uppercase lg:order-1 lg:gap-2 lg:tracking-[0.18em]">
          <span aria-hidden="true" className="size-2 rounded-full bg-pulse" />
          {status}
        </p>
      </div>

      <div className="space-y-3 sm:space-y-6 lg:col-start-2 lg:row-start-2">
        {!isFinished && (
          <p className="max-w-xs text-base leading-relaxed text-muted">
            Hit the target for 20 points.
          </p>
        )}

        <div className="space-y-3">
          <p className="text-sm font-bold text-copy">Choose target color:</p>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setTargetColor("green")}
              disabled={isPlaying || isFinished}
              aria-pressed={targetColor === "green"}
              className={`rounded-lg border px-4 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60 ${
                targetColor === "green"
                  ? "border-pulse bg-pulse/20 text-pulse"
                  : "border-edge text-copy"
              }`}
            >
              Green
            </button>

            <button
              type="button"
              onClick={() => setTargetColor("blue")}
              disabled={isPlaying || isFinished}
              aria-pressed={targetColor === "blue"}
              className={`rounded-lg border px-4 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60 ${
                targetColor === "blue"
                  ? "border-cyan bg-cyan/20 text-cyan"
                  : "border-edge text-copy"
              }`}
            >
              Blue
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button onClick={startGame} disabled={isPlaying || isFinished}>
            <span aria-hidden="true" className="play-icon" /> Start Game
          </Button>
          <Button to="/" variant="secondary">Back to Home</Button>
        </div>
      </div>

      <div className="board-preview w-full max-w-lg rounded-2xl border border-edge p-2.5 sm:p-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <GameHeader score={game.score} seconds={game.secondsLeft} roundSeconds={ROUND_SECONDS} />

        <div className="mt-3 sm:mt-4">
          <GameBoard
            targetCell={isFinished ? null : game.targetCell}
            onTargetClick={isPlaying ? hitTarget : undefined}
            targetColor={targetColor}
          />
        </div>
      </div>
    </section>
  );
}
