export function isGridPathCell(
  selected: { x: number; y: number },
  cell: { x: number; y: number }
) {
  return selected.x === cell.x || selected.y === cell.y;
}
