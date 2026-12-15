import { memo } from 'react'
import StarMap from './StarMap'
import './sky-art.css'

function City({ seed }: { seed: number }) {
  return (
    <g fill="#101938">
      {Array.from({ length: 43 }, (_, i) => {
        const h = 38 + ((i * 79 + seed * 23) % 131) + (i % 9 === 0 ? 98 : 0)
        return (
          <g key={i} transform={`translate(${i * 37 - 50},${728 - h})`}>
            <path d={`M0 0 h11 v-9 h19 v9 h14 v${h} H0Z`} />
            {i % 4 === 0 && <path d="M18 0v-38" stroke="#141937" strokeWidth="3" />}
            {Array.from({ length: Math.floor(h / 17) }, (_, j) => (
              <path
                key={j}
                d={`M6 ${12 + j * 16}h31`}
                stroke={j % 4 === 0 ? '#ffc292' : '#a1ccff'}
                strokeDasharray={j % 3 ? '4 7' : '9 4'}
                strokeWidth="4"
                opacity={0.12 + ((i * 7 + j * 5) % 6) / 15}
              />
            ))}
          </g>
        )
      })}
      <path d="M0 720H1440V920H0Z" />
    </g>
  )
}
function Bridge() {
  return (
    <g>
      <path
        fill="#273663"
        d="M0 552L120 491 314 575 606 407 756 493 1026 357 1245 462 1440 333V748H0Z"
      />
      <path
        fill="#14244b"
        d="M0 624L180 561 306 605 487 541 666 607 810 514 1041 572 1259 468 1440 521V756H0Z"
      />
      <g stroke="#0e1c41" fill="none">
        <path d="M0 689Q720 578 1490 633" strokeWidth="24" />
        {[613, 1323].map((x) => (
          <g key={x}>
            <path d={`M${x} 760V378m22 0v382`} strokeWidth="13" />
            <path d={`M${x} 400h23m0 90h-23m0 90h23`} strokeWidth="11" />
            <circle cx={x + 11} cy={375} r={5} fill="#ffad7a" stroke="none" />
          </g>
        ))}
        <path d="M10 663Q485 594 612 392Q955 793 1322 392Q1380 477 1490 528" strokeWidth="5" />
        {Array.from({ length: 21 }, (_, i) => (
          <path
            key={i}
            d={`M${632 + i * 33} ${407 + 184 * Math.sin((i * Math.PI) / 20)}V624`}
            strokeWidth={2}
          />
        ))}
        <path
          d="M0 684Q720 573 1490 628"
          stroke="#ffbd91"
          strokeWidth="3"
          strokeDasharray="15 17"
        />
      </g>
      <path fill="#101938" d="M0 719H1440V900H0Z" />
    </g>
  )
}
function Campus() {
  return (
    <g>
      <City seed={2} />
      <g fill="#121936" stroke="#121936">
        <path d="M381 726V552h203V418h25v-47h23v47h22v308ZM1232 725V512l92-55 92 55v213Z" />
        <path
          d="M30 409Q353 576 651 417Q1100 592 1470 388M24 431Q366 587 645 448Q1100 621 1470 415"
          fill="none"
          strokeWidth="3"
        />
        <path d="M0 751H1450" strokeWidth="12" />
      </g>
      <g transform="translate(1168,653)">
        <path d="M73 0l35-36 35 36m-35-36h45" stroke="#111930" strokeWidth="5" fill="none" />
        <rect width="227" height="84" rx="18" fill="#276469" />
        <path d="M0 57H227" stroke="#f4c172" strokeWidth="9" />
        <path d="M12 30h207" stroke="#ffcb97" strokeWidth="28" strokeDasharray="18 9" />
        <circle cx="42" cy="87" r="10" fill="#141934" />
        <circle cx="187" cy="87" r="10" fill="#141934" />
      </g>
    </g>
  )
}
function SkyMarks({ stage }: { stage: number }) {
  if (stage === 1)
    return (
      <g fill="#f7faff" stroke="#d1ebff">
        <path d="M686 260Q944 66 1309 268" strokeWidth="2" strokeDasharray="6 8" fill="none" />
        <circle cx="686" cy="260" r="6" />
        <circle cx="1309" cy="268" r="6" />
        <g stroke="none" fontSize="16" letterSpacing="2" fontWeight="700">
          <text x="686" y="239" textAnchor="middle">
            SWEDEN
          </text>
          <text x="1309" y="248" textAnchor="middle">
            CHINA
          </text>
        </g>
      </g>
    )
  if (stage === 2)
    return (
      <g stroke="#ffd0ad" strokeWidth="3" strokeLinecap="round" opacity=".64">
        {Array.from({ length: 94 }, (_, i) => {
          const amp = 5 + Math.abs(Math.sin(i * 1.19) * Math.cos(i * 0.177)) * 43
          return <path key={i} d={`M${542 + i * 10} ${260 - amp}v${amp * 2}`} />
        })}
      </g>
    )
  if (stage === 4)
    return (
      <g fill="none" stroke="#66f9ed" strokeWidth="2" opacity=".57">
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={`translate(0,${i * 24})`}>
            <path d="M420 558H598L986 170H1240L1350 280H1500" opacity=".31" />
            <path
              className="signal"
              d="M420 558H598L986 170H1240L1350 280H1500"
              strokeDasharray="35 1320"
              style={{ animationDelay: -i * 1.23 + 's' }}
            />
            <circle cx="1240" cy="170" r="4" />
          </g>
        ))}
      </g>
    )
  if (stage === 3) return null
  return (
    <g opacity=".72" fill="none" stroke="#ffe7b9">
      <path d="M490 650Q684 64 1131 252T1489 190" strokeDasharray="5 9" strokeWidth="2" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g
          key={i}
          transform={`translate(${[604, 726, 1142, 1262, 1374][i]} ${[389, 255, 230, 296, 262][i]}) rotate(${[-31, -14, 17, 26, 42][i]})`}
        >
          <path
            d="M0 0h31l12 12v46H0ZM31 0v12h12M8 21h26M8 30h26M8 39h17"
            fill="#ffffff0c"
            strokeWidth="1.6"
          />
          {stage === 5 && <path d="M22 47l7 7 17-19" strokeWidth="4" stroke="#b2ffe7" />}
        </g>
      ))}
    </g>
  )
}

const Scene = memo(function Scene({ stage }: { stage: number }) {
  return (
    <>
      <svg className="horizon" viewBox="0 0 1440 900" preserveAspectRatio="none">
        {stage === 1 ? <Bridge /> : stage === 2 ? <Campus /> : <City seed={stage} />}
        <SkyMarks stage={stage} />
      </svg>
      {stage === 3 && <StarMap />}
    </>
  )
})

export default function SkyArt({ level }: { level: number }) {
  return (
    <div className="cosmos" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className={'sky sky' + i + (level === i ? ' active' : '')}>
          <div className="sunrise" />
          <Scene stage={i} />
        </div>
      ))}
      <div className="dust">
        {Array.from({ length: 76 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 47) % 99) + '%',
              top: 5 + ((i * 31) % 69) + '%',
              animationDelay: -i * 0.53 + 's',
            }}
          />
        ))}
      </div>
    </div>
  )
}
