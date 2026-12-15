import { memo } from 'react'

// A visual metaphor. Positions are illustrative, with one point per PathwayIQ career.
const points = Array.from({ length: 238 }, (_, i) => {
  const angle = 2.399963 * i
  const radius = 32 * Math.sqrt((i + 1) / 238)
  const x = radius * Math.cos(angle),
    y = radius * Math.sin(angle)
  return {
    x: 50 + x * 1.34,
    y: 33 + y * 0.72 - x * 0.28,
    r: i % 7 === 0 ? 0.23 : 0.09 + (i % 5) * 0.018,
  }
})
const lines = [
  [121, 87, 142, 197, 163, 218],
  [58, 37, 71, 105, 160, 215],
  [67, 33, 12, 25, 80, 114],
  [123, 89, 55, 21, 8, 42, 76, 131, 186],
  [132, 98, 64, 30, 51, 85],
  [124, 90, 56, 22, 43, 77, 111],
  [220, 165, 110, 144, 178, 233],
]
export default memo(function StarMap() {
  return (
    <svg className="starmap" viewBox="0 0 100 66" preserveAspectRatio="xMidYMid meet">
      <g fill="none" stroke="#62dfff" strokeWidth=".06">
        {lines.map((line) => (
          <polyline
            key={line[0]}
            points={line.map((i) => points[i].x + ',' + points[i].y).join(' ')}
          />
        ))}
      </g>
      {points.map(({ x, y, r }, i) => (
        <circle cx={x} cy={y} r={r} key={i} fill={i % 8 === 0 ? '#ffe78c' : '#affaff'} />
      ))}
    </svg>
  )
})
