
import GameCell from "./GameCell.jsx";

export const CELL_COUNT = 36;
const cellNumbers = Array.from({ length: CELL_COUNT }, (_, index) => index + 1);

export default function GameBoard({ targetCell, onTargetClick, targetColor = "green" }) {
  const targetPosition = targetCell === null ? null : {
    gridRow: Math.ceil(targetCell / 6),
    gridColumn: ((targetCell - 1) % 6) + 1,
  };

  const targetLabel = targetPosition
    ? `Target in row ${targetPosition.gridRow}, column ${targetPosition.gridColumn}.`
    : "";

  let boardLabel = "6 by 6 board. No active target.";
  if (targetPosition) boardLabel = `6 by 6 board preview. ${targetLabel}`;
  if (onTargetClick) boardLabel = "6 by 6 game board";

  return (
    <div
      role={onTargetClick ? "group" : "img"}
      aria-label={boardLabel}
      className="grid grid-cols-6 gap-1.5 rounded-xl border border-edge bg-night/80 p-1.5 sm:gap-2.5 sm:p-3"
    >
      {targetPosition && (
        <GameCell
          isTarget
          position={targetPosition}
          label={targetLabel}
          targetColor={targetColor}
          onClick={onTargetClick && (() => onTargetClick(targetCell))}
        />
      )}

      {cellNumbers
        .filter((cellNumber) => cellNumber !== targetCell)
        .map((cellNumber) => <GameCell key={cellNumber} />)}
    </div>
  );
}
