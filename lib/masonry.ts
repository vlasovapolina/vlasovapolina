/* Pinterest grid in a staggered order: the seams between tiles never line up across neighbouring columns.
   Everything is measured in column widths. Tiles keep the order from the content, but one may step
   a few places ahead when that is what breaks a straight line. */
type Spot = { col: number; y: number };
type State = { tops: number[]; seams: number[][]; spots: Spot[]; left: number[]; cost: number };

const AHEAD = 5, BEAM = 160, CLEAR = 0.2; // seams closer than 20% of a column read as one line

export function masonry(heights: number[], cols: number, gap: number): Spot[] {
  let beam: State[] = [{ tops: Array(cols).fill(0), seams: Array.from({ length: cols }, () => []), spots: [], left: heights.map((_, i) => i), cost: 0 }];

  for (let n = 0; n < heights.length; n++) {
    const next: State[] = [];
    for (const s of beam) {
      const low = Math.min(...s.tops);
      s.left.slice(0, AHEAD).forEach((item, skipped) => {
        for (let col = 0; col < cols; col++) {
          // only the shortest columns take a tile, so no column runs far ahead
          if (s.tops[col] > low + 0.45 || (s.tops[col] === low && s.tops.indexOf(low) < col)) continue;
          const y = s.tops[col], end = y + heights[item];
          let cost = s.cost + skipped * 0.25 + (y - low) * 0.5;
          for (const side of [col - 1, col + 1]) for (const seam of s.seams[side] ?? []) {
            const d = Math.abs(seam - end);
            if (d < CLEAR) cost += 4 + (CLEAR - d) * 80;
          }
          next.push({
            cost,
            tops: s.tops.map((t, i) => (i === col ? end + gap : t)),
            seams: s.seams.map((list, i) => (i === col ? [...list, end] : list)),
            spots: Object.assign([...s.spots], { [item]: { col, y } }),
            left: s.left.filter(i => i !== item),
          });
        }
      });
    }
    beam = next.sort((a, b) => a.cost - b.cost).slice(0, BEAM);
  }
  const uneven = (s: State) => Math.max(...s.tops) - Math.min(...s.tops);
  return beam.sort((a, b) => a.cost + uneven(a) - b.cost - uneven(b))[0].spots;
}
