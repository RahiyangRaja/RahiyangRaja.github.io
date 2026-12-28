// Soft purple glows and slowly drifting data points behind the whole page.
// Plain CSS animation (see globals.css), still for "reduce motion" visitors.
// Each point: [left %, top %, size px, seconds per drift]
const points = [
  [4, 18, 7, 19],
  [11, 62, 5, 23],
  [17, 34, 4, 17],
  [23, 84, 8, 26],
  [31, 12, 5, 21],
  [38, 71, 4, 18],
  [46, 42, 6, 24],
  [54, 90, 5, 20],
  [61, 24, 4, 22],
  [68, 58, 7, 25],
  [75, 9, 5, 18],
  [82, 76, 6, 21],
  [89, 38, 8, 27],
  [96, 66, 5, 19],
];

export function Background() {
  return (
    <div aria-hidden="true" className="site-background">
      <span className="glow glow-a" />
      <span className="glow glow-b" />
      {points.map(([left, top, size, seconds]) => (
        <span
          key={left}
          className="point"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            animationDuration: `${seconds}s`,
            animationDelay: `-${left / 4}s`,
          }}
        />
      ))}
    </div>
  );
}
