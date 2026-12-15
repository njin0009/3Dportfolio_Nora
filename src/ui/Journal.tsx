/**
 * Journal Spread Carousel, adapted from the component Nora shared (round 5).
 * Changes: no embedded font (the site's Caveat is used), no placeholder chips, no
 * share / delete / add actions; the bottom bar is previous, extras, next. Auto-play is
 * off by default, and `jump` lets the page turn to a spread from outside.
 */
import * as React from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, Play, X } from 'lucide-react'

/** The short card that opens when a note or photo is tapped. Keep it to a sentence or two. */
export type JournalZoom = {
  title?: string
  text?: string
  images?: string[]
  links?: { href: string; label: string; download?: boolean }[]
  /** Offer to play this stop of the journey. */
  play?: number
}

/** A photo pinned to a spread. x / y / w are percentages of the whole spread. */
export type JournalPrint = {
  src: string
  alt?: string
  x: number
  y: number
  w: number
  rotate?: number
  caption?: string
  /** A strip of washi tape across the top instead of a polaroid border. */
  tape?: boolean
  /** Picture shape, as CSS aspect-ratio. Defaults to 4 / 5. */
  aspect?: string
  fit?: 'cover' | 'contain'
  zoom?: JournalZoom
}

/** A handwritten note on a spread. x / y / w are percentages of the whole spread. */
export type JournalNote = {
  x: number
  y: number
  w: number
  title?: string
  body?: string
  rotate?: number
  /** "card" sits on a torn paper slip; "pen" writes straight onto the paper; "ink" onto a photo. */
  style?: 'card' | 'pen' | 'ink'
  /** Washi tape across the top of a card. */
  tape?: boolean
  zoom?: JournalZoom
}

/** One open double page. The image runs across both pages and folds at the spine. */
export type JournalSpread = {
  id?: string
  label?: string
  image?: string
  alt?: string
  imagePosition?: string
  /** Paper colour when there is no image, or under it while it loads. */
  paper?: string
  prints?: JournalPrint[]
  notes?: JournalNote[]
}

export interface JournalSpreadCarouselProps {
  spreads: JournalSpread[]
  title?: string
  /** The line under the title. Defaults to the page count. */
  meta?: string
  height?: string
  initialIndex?: number
  /** Turn to this spread each time a new object is passed. */
  jump?: { to: number }
  /** Milliseconds between automatic page turns; false turns it off. Stops on the first touch. */
  autoPlay?: number | false
  onIndexChange?: (index: number) => void
  /** Extra controls between the previous and next buttons. */
  extras?: React.ReactNode
  className?: string
  /** Shows a close button; the book shuts before this is called. */
  onClose?: () => void
  /** Called when a zoomed note's play button is pressed. */
  onPlay?: (stop: number) => void
  /** Just the book: no backdrop panel, title or button bar. The close button sits on the book. */
  bare?: boolean
  /** Filled with a function that shuts the book, then calls onClose. */
  closeRef?: React.MutableRefObject<(() => void) | null>
}

// #region pose
const OPEN = 5 // the centre spread's slight V at the spine, degrees
const SIDE = 80 // how far a stacked page turns towards the middle
const FOLD = 174 // a page folding shut over its partner

export function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v
}

/** Spread shape for a stage: 5:4 on wide stages, taller pages on a portrait phone. */
export function spreadAspect(stageW: number, stageH: number, bare = false): number {
  return stageW < 640 && stageH > stageW ? (bare ? 0.74 : 0.86) : 1.25
}

/** Spread width for a stage, keeping room for the side stacks. */
export function spreadWidth(stageW: number, stageH: number, bare = false): number {
  if (stageW <= 0 || stageH <= 0) return 0
  const narrow = stageW < 640
  const share = narrow ? (bare ? 0.9 : 0.84) : bare ? 0.6 : 0.54
  const tall = bare ? 0.84 : 0.9
  return Math.round(
    Math.min(stageW * share, stageH * tall * spreadAspect(stageW, stageH, bare), bare ? 1240 : 980),
  )
}

/**
 * Where spread `p` steps from the centre sits. 0 is open in the middle; ±1 is the first
 * page of each stack, and further ones step outwards and back.
 */
export function poseFor(p: number, w: number) {
  const d = Math.abs(p)
  const a = d < 1 ? d : 1
  const s = p < 0 ? -1 : 1
  const out = d > 1 ? d - 1 : 0
  const x = s * (a * (w * 0.5 + w * 0.03) + out * w * 0.055)
  const z = -(a * w * 0.42 + out * w * 0.06)
  // Pages on the side they stack to turn edge-on; the other page folds shut over them.
  // The fold eases in (a * a) so the leaving and arriving spreads overlap mid-turn.
  const fold = a * a
  const left = p > 0 ? OPEN + (FOLD - OPEN) * fold : OPEN + (SIDE - OPEN) * a
  const right = p < 0 ? -(OPEN + (FOLD - OPEN) * fold) : -(OPEN + (SIDE - OPEN) * a)
  const shade = (deg: number) => clamp((Math.abs(deg) - OPEN) / 95, 0, 0.62)
  return {
    x,
    z,
    left,
    right,
    shadeLeft: shade(left),
    shadeRight: shade(right),
    opacity: clamp(7.2 - d, 0, 1),
    hidden: d > 7.2,
  }
}

/** Where a drag lets go: the nearest spread, nudged by the flick. */
export function settle(pos: number, velocity: number, n: number): number {
  return clamp(Math.round(pos + clamp(velocity * 0.18, -1.5, 1.5)), 0, Math.max(0, n - 1))
}

/** Tween length for a jump of `steps` spreads; longer jumps riffle faster per page. */
export function durationFor(steps: number): number {
  return steps <= 0 ? 0 : Math.round(560 * Math.sqrt(Math.min(steps, 12)))
}

export function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}
// #endregion

const HAND = "'Caveat Variable', 'Caveat', cursive"

const CSS =
  '.jsc-root{position:relative;width:100%;display:grid;grid-template-rows:auto minmax(0,1fr) auto;overflow:hidden;' +
  'background:radial-gradient(120% 80% at 50% 35%,#3f4565 0%,#363b58 55%,#2d3149 100%);color:#f4f2ee;border-radius:24px;' +
  "font-family:ui-rounded,'SF Pro Rounded',system-ui,-apple-system,'Segoe UI',sans-serif;outline:none;user-select:none;-webkit-user-select:none;container-type:inline-size}" +
  '.jsc-root:focus-visible{box-shadow:inset 0 0 0 2px rgba(255,255,255,.55)}' +
  '.jsc-head{padding:clamp(14px,2cqi,26px) 16px 0;text-align:center;pointer-events:none}' +
  '.jsc-title{margin:0;font-weight:700;font-size:clamp(20px,2.6cqi,34px);letter-spacing:-.01em;line-height:1.1}' +
  '.jsc-meta{margin-top:.45em;font-size:clamp(11px,1.1cqi,14px);font-weight:600;opacity:.82}' +
  '.jsc-stage{position:relative;touch-action:pan-y;cursor:grab}' +
  '.jsc-stage[data-drag]{cursor:grabbing}' +
  '.jsc-floor{position:absolute;left:50%;top:50%;width:calc(var(--jsc-w) * 1.55);height:calc(var(--jsc-h) * .62);transform:translate(-50%,calc(var(--jsc-h) * .2));' +
  'background:#20243a;opacity:.55;filter:blur(calc(var(--jsc-w) * .03));border-radius:calc(var(--jsc-w) * .04);pointer-events:none}' +
  '.jsc-view{position:absolute;inset:0;perspective:calc(var(--jsc-w) * 2.3);perspective-origin:50% 46%}' +
  '.jsc-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}' +
  '.jsc-item{position:absolute;left:0;top:0;transform-style:preserve-3d;visibility:hidden}' +
  '.jsc-page{position:absolute;top:calc(var(--jsc-h) * -.5);width:calc(var(--jsc-w) * .5);height:var(--jsc-h);overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;' +
  'background:#efebe3;box-shadow:0 1px 0 rgba(255,255,255,.35) inset}' +
  '.jsc-page[data-side=l]{left:calc(var(--jsc-w) * -.5);transform-origin:100% 50%;border-radius:calc(var(--jsc-w) * .034) 0 0 calc(var(--jsc-w) * .034)}' +
  '.jsc-page[data-side=r]{left:0;transform-origin:0 50%;border-radius:0 calc(var(--jsc-w) * .034) calc(var(--jsc-w) * .034) 0}' +
  '.jsc-sheet{position:absolute;top:0;width:var(--jsc-w);height:var(--jsc-h);pointer-events:none;' +
  'background-image:radial-gradient(rgba(40,40,70,.13) 1px,transparent 1.2px);background-size:calc(var(--jsc-w) * .03) calc(var(--jsc-w) * .03)}' +
  '.jsc-page[data-side=l]>.jsc-sheet{left:0}' +
  '.jsc-page[data-side=r]>.jsc-sheet{left:calc(var(--jsc-w) * -.5)}' +
  '.jsc-bg{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block}' +
  '.jsc-gutter{position:absolute;inset:0}' +
  '.jsc-page[data-side=l] .jsc-gutter{background:linear-gradient(90deg,rgba(255,255,255,0) 82%,rgba(20,18,30,.08) 93%,rgba(20,18,30,.26))}' +
  '.jsc-page[data-side=r] .jsc-gutter{background:linear-gradient(270deg,rgba(255,255,255,0) 82%,rgba(20,18,30,.08) 93%,rgba(20,18,30,.26))}' +
  '.jsc-shade{position:absolute;inset:0;background:#141729;opacity:var(--jsc-s,0)}' +
  '.jsc-print{position:absolute;margin:0;background:#fbfaf6;padding:3.5% 3.5% 0;box-shadow:0 .4em 1em rgba(18,16,30,.28),0 .1em .2em rgba(18,16,30,.2);font-size:calc(var(--jsc-w) * .01)}' +
  '.jsc-print img{display:block;width:100%;height:auto;max-width:none;aspect-ratio:4/5;object-fit:cover;background:#dfe4f2}' +
  `.jsc-print figcaption{font-family:${HAND};font-weight:650;color:#2a2c3e;text-align:center;font-size:calc(var(--jsc-w) * .03);line-height:1;padding:.3em 0 .4em}` +
  '.jsc-print[data-tape]{padding:0;background:none}' +
  ".jsc-print[data-tape]::before,.jsc-note[data-tape]::before{content:'';position:absolute;left:50%;top:-6%;width:46%;height:11%;transform:translateX(-50%) rotate(-3deg);background:rgba(236,226,196,.78);box-shadow:0 1px 2px rgba(0,0,0,.12)}" +
  '.jsc-note[data-tape]::before{top:-.55em;height:1.1em;width:40%;background:rgba(255,209,102,.7)}' +
  '.jsc-print[data-tape] figcaption{position:absolute;left:0;right:0;bottom:-1.1em;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.55)}' +
  `.jsc-note{position:absolute;font-family:${HAND};font-weight:600;line-height:1.05;color:#272a3f}` +
  '.jsc-note[data-style=card]{background:#f6f1e6;padding:.6em .8em .7em;box-shadow:0 .3em .9em rgba(18,16,30,.25);clip-path:polygon(0 3%,7% 0,18% 2%,31% 0,46% 2%,60% 0,74% 2%,88% 0,100% 2%,99% 100%,84% 98%,69% 100%,52% 98%,37% 100%,21% 98%,6% 100%,1% 97%)}' +
  '.jsc-note[data-style=card][data-tape]{clip-path:none}' +
  '.jsc-note[data-style=ink]{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.45),0 0 12px rgba(0,0,0,.25)}' +
  '.jsc-note b{display:block;font-weight:700;font-size:calc(var(--jsc-w) * .048);margin-bottom:.12em}' +
  '.jsc-note span{display:block;font-size:calc(var(--jsc-w) * .032)}' +
  '.jsc-note[data-style=pen] b{font-size:calc(var(--jsc-w) * .062);color:#2c2a6b}' +
  '@container (max-width:640px){.jsc-note b{font-size:calc(var(--jsc-w) * .07)}.jsc-note[data-style=pen] b{font-size:calc(var(--jsc-w) * .082)}' +
  '.jsc-note span{font-size:calc(var(--jsc-w) * .05)}.jsc-print figcaption{font-size:calc(var(--jsc-w) * .045)}}' +
  '.jsc-bar{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:clamp(10px,1.4cqi,18px);padding:clamp(12px,1.6cqi,22px) 12px clamp(16px,2.4cqi,30px);position:relative;z-index:2}' +
  '.jsc-btn{display:grid;place-items:center;width:clamp(40px,3.6cqi,50px);height:clamp(40px,3.6cqi,50px);border-radius:50%;border:0;padding:0;cursor:pointer;color:#262a40;background:#fff;' +
  'box-shadow:0 4px 14px rgba(10,12,28,.28);transition:transform .2s cubic-bezier(.2,.7,.2,1)}' +
  '.jsc-btn:disabled{opacity:.35;cursor:default}' +
  '.jsc-btn:not(:disabled):hover{transform:translateY(-2px)}' +
  '.jsc-btn:not(:disabled):active{transform:scale(.94)}' +
  '.jsc-btn svg{width:18px;height:18px;flex:none}' +
  '.jsc-btn:focus-visible{outline:2px solid #fff;outline-offset:3px}' +
  '.jsc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}' +
  // Tap targets: a small plus on each note or photo of the open spread.
  '.jsc-gutter,.jsc-shade{pointer-events:none}' +
  '.jsc-item[data-cur] [data-z]{cursor:zoom-in;pointer-events:auto}' +
  ".jsc-item[data-cur] [data-z]::after{content:'+';position:absolute;right:-.45em;top:-.45em;width:1.1em;height:1.1em;border-radius:50%;display:grid;place-items:center;" +
  'font:700 calc(var(--jsc-w) * .024)/1 ui-rounded,system-ui,sans-serif;background:#2c2a6b;color:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25);animation:jsc-ping 2.4s ease-in-out infinite}' +
  '.jsc-item[data-cur] .jsc-print[data-z]::after{font-size:calc(var(--jsc-w) * .024 * 1)}' +
  '@keyframes jsc-ping{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}' +
  '.jsc-item[data-cur] .jsc-note[data-style=card][data-z]:hover,.jsc-item[data-cur] .jsc-print[data-z]:hover{box-shadow:0 .5em 1.5em rgba(18,16,30,.4)}' +
  '.jsc-note[data-style=card][data-z]{clip-path:none}' +
  // The cover, shut over the first spread until the book opens.
  '.jsc-cover{position:absolute;left:0;top:calc(var(--jsc-h) * -.5);width:calc(var(--jsc-w) * .5);height:var(--jsc-h);transform-origin:0 50%;transform-style:preserve-3d;pointer-events:none}' +
  '.jsc-cover>div{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:0 calc(var(--jsc-w) * .03) calc(var(--jsc-w) * .03) 0}' +
  '.jsc-cover-f{background:linear-gradient(135deg,#3b3f86 0%,#2c2f63 55%,#24264f 100%);box-shadow:inset 6px 0 10px rgba(0,0,0,.35),inset 0 0 0 calc(var(--jsc-w) * .012) rgba(255,255,255,.06);' +
  'display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:#f6f1e6;padding:0 14%}' +
  `.jsc-cover-f b{font-family:${HAND};font-weight:700;font-size:calc(var(--jsc-w) * .075);line-height:1}` +
  `.jsc-cover-f i{font-family:${HAND};font-style:normal;font-size:calc(var(--jsc-w) * .034);opacity:.8;margin-top:.5em}` +
  '.jsc-cover-f::after{content:"";position:absolute;right:12%;top:0;bottom:0;width:calc(var(--jsc-w) * .022);background:#f3c24f;box-shadow:0 0 4px rgba(0,0,0,.3)}' +
  '.jsc-cover-b{transform:rotateY(180deg);border-radius:calc(var(--jsc-w) * .03) 0 0 calc(var(--jsc-w) * .03) !important;background:#e9e1cf}' +
  // Just the book: no panel, title or bar; the close button sits on the book's top corner.
  '.jsc-root[data-bare]{background:none;border-radius:0;grid-template-rows:minmax(0,1fr)}' +
  '.jsc-root[data-bare] .jsc-floor{opacity:.35}' +
  '.jsc-root[data-bare] .jsc-x{right:auto;left:calc(50% + var(--jsc-w) * .5 - 26px);top:calc(50% - var(--jsc-h) * .5 - 22px);background:#2c2a6b;color:#fff;transition:opacity .2s}' +
  // The zoomed card.
  '.jsc-x{position:absolute;right:clamp(10px,1.6cqi,20px);top:clamp(10px,1.6cqi,20px);z-index:3}' +
  '.jsc-zoom{position:absolute;inset:0;z-index:5;display:grid;place-items:center;padding:16px;background:rgba(20,22,40,.55);backdrop-filter:blur(4px);animation:jsc-fade .2s ease-out}' +
  '.jsc-zcard{position:relative;width:min(640px,100%);max-height:100%;overflow:auto;background:#f6f1e6;color:#272a3f;border-radius:6px;padding:clamp(20px,3cqi,32px);' +
  'box-shadow:0 1.2em 3em rgba(8,8,20,.5);transform:rotate(-1deg);animation:jsc-pop .32s cubic-bezier(.2,.9,.25,1.15);user-select:text;-webkit-user-select:text}' +
  ".jsc-zcard::before{content:'';position:absolute;left:50%;top:-10px;width:34%;height:22px;transform:translateX(-50%) rotate(-2deg);background:rgba(255,209,102,.75)}" +
  `.jsc-zcard h3{margin:0 2em .2em 0;font-family:${HAND};font-weight:700;font-size:clamp(28px,3cqi,46px);line-height:1.05;color:#2c2a6b}` +
  ".jsc-zcard p{margin:.5em 0 0;font:500 clamp(15px,1.35cqi,19px)/1.5 'Plus Jakarta Sans Variable','Plus Jakarta Sans',system-ui,sans-serif;color:#33374f}" +
  '.jsc-zimgs{display:flex;gap:10px;margin-top:.8em;justify-content:center}' +
  '.jsc-zimgs img{display:block;min-width:0;flex:1 1 0;max-width:100%;max-height:calc(var(--jsc-h) * .62);object-fit:contain;background:#fff;box-shadow:0 .3em .9em rgba(18,16,30,.2)}' +
  '.jsc-zacts{display:flex;flex-wrap:wrap;gap:8px;margin-top:1em}' +
  ".jsc-zacts a,.jsc-zacts button{display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 15px;border-radius:40px;border:0;cursor:pointer;background:#2c2a6b;color:#fff;text-decoration:none;font:600 14px/1 'Plus Jakarta Sans Variable',system-ui,sans-serif}" +
  '.jsc-zacts svg{width:16px;height:16px}' +
  '.jsc-zx{position:absolute;right:10px;top:10px;width:34px;height:34px;border-radius:50%;border:0;display:grid;place-items:center;background:#fff;color:#272a3f;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.15)}' +
  '.jsc-zx svg{width:16px;height:16px}' +
  '@keyframes jsc-fade{from{opacity:0}}' +
  '@keyframes jsc-pop{from{opacity:0;transform:scale(.6) rotate(-6deg)}}' +
  '@media (prefers-reduced-motion:reduce){.jsc-btn{transition:none}.jsc-zoom,.jsc-zcard,[data-z]::after{animation:none}}'

function Sheet({ spread }: { spread: JournalSpread }) {
  return (
    <div className="jsc-sheet" style={{ backgroundColor: spread.paper }}>
      {spread.image ? (
        <img
          className="jsc-bg"
          src={spread.image}
          alt=""
          draggable={false}
          decoding="async"
          style={{ maxWidth: 'none', objectPosition: spread.imagePosition }}
        />
      ) : null}
      {spread.prints?.map((p, k) => (
        <figure
          key={k}
          className="jsc-print"
          data-tape={p.tape ? '' : undefined}
          data-z={p.zoom ? 'p' + k : undefined}
          style={{
            left: p.x + '%',
            top: p.y + '%',
            width: p.w + '%',
            transform: 'rotate(' + (p.rotate ?? 0) + 'deg)',
          }}
        >
          <img
            src={p.src}
            alt=""
            draggable={false}
            decoding="async"
            style={{
              maxWidth: 'none',
              aspectRatio: p.aspect,
              objectFit: p.fit,
              background: p.fit === 'contain' ? '#fff' : undefined,
            }}
          />
          {p.caption ? <figcaption>{p.caption}</figcaption> : null}
        </figure>
      ))}
      {spread.notes?.map((t, k) => (
        <div
          key={k}
          className="jsc-note"
          data-style={t.style ?? 'card'}
          data-tape={t.tape ? '' : undefined}
          data-z={t.zoom ? 'n' + k : undefined}
          style={{
            left: t.x + '%',
            top: t.y + '%',
            width: t.w + '%',
            transform: 'rotate(' + (t.rotate ?? 0) + 'deg)',
          }}
        >
          {t.title ? <b>{t.title}</b> : null}
          {t.body ? <span>{t.body}</span> : null}
        </div>
      ))}
    </div>
  )
}

export default function JournalSpreadCarousel({
  spreads,
  title = 'Journal',
  meta,
  height = '100svh',
  initialIndex = 0,
  jump,
  autoPlay = false,
  onIndexChange,
  extras,
  className,
  onClose,
  onPlay,
  closeRef,
  bare = false,
}: JournalSpreadCarouselProps) {
  const n = spreads.length
  const start = clamp(Math.round(initialIndex), 0, Math.max(0, n - 1))
  const [index, setIndex] = React.useState(start)
  const [reduced, setReduced] = React.useState(false)
  const [dragging, setDragging] = React.useState(false)
  const rootRef = React.useRef(null as HTMLDivElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const items = React.useRef([] as (HTMLDivElement | null)[])
  const pages = React.useRef([] as (HTMLDivElement | null)[])
  const width = React.useRef(0) // cached on resize; the frame loop never measures
  const pos = React.useRef(start)
  const target = React.useRef(start)
  const tween = React.useRef(
    null as null | {
      from: number
      to: number
      t0: number
      dur: number
      ease: (t: number) => number
    },
  )
  const raf = React.useRef(0)
  const drag = React.useRef(
    null as null | {
      id: number
      x: number
      from: number
      lastX: number
      lastT: number
      v: number
      moved: boolean
    },
  )
  const touched = React.useRef(false)
  const reducedRef = React.useRef(false)
  const onIndexRef = React.useRef(onIndexChange)
  onIndexRef.current = onIndexChange
  const [zoom, setZoom] = React.useState(null as JournalZoom | null)
  const bareRef = React.useRef(bare)
  const closeBtn = React.useRef(null as HTMLButtonElement | null)
  const sceneRef = React.useRef(null as HTMLDivElement | null)
  const coverRef = React.useRef(null as HTMLDivElement | null)
  // How open the book is: 0 shut under its cover, 1 open on the current spread.
  const open = React.useRef(0)
  const openTween = React.useRef(
    null as null | { from: number; to: number; t0: number; dur: number; done?: () => void },
  )

  const paint = React.useCallback(() => {
    const w = width.current
    if (!w) return
    const o = easeInOut(open.current)
    const scene = sceneRef.current
    if (scene)
      scene.style.transform =
        'translateX(' +
        (-(1 - o) * w * 0.25).toFixed(2) +
        'px) scale(' +
        (0.9 + 0.1 * o).toFixed(3) +
        ')'
    const cover = coverRef.current
    if (cover) {
      const k = open.current
      cover.style.visibility = k >= 1 ? 'hidden' : 'visible'
      cover.style.opacity = String(k < 0.86 ? 1 : clamp((1 - k) / 0.14, 0, 1))
      cover.style.transform =
        'rotateY(' + (-(OPEN + (180 - 2 * OPEN) * o)).toFixed(2) + 'deg) translateZ(1.5px)'
    }
    const stacks = clamp((open.current - 0.55) / 0.45, 0, 1)
    const x = closeBtn.current
    if (x) {
      x.style.opacity = String(stacks)
      x.style.visibility = stacks > 0 ? 'visible' : 'hidden'
    }
    const leftShown = clamp((open.current - 0.42) / 0.2, 0, 1)
    for (let i = 0; i < items.current.length; i++) {
      const el = items.current[i]
      if (!el) continue
      const q = poseFor(i - pos.current, w)
      if (q.hidden) {
        el.style.visibility = 'hidden'
        continue
      }
      const centre = i === target.current
      el.style.visibility = centre || stacks > 0 ? 'visible' : 'hidden'
      el.style.opacity = String(q.opacity * (centre ? 1 : stacks))
      el.style.transform = 'translate3d(' + q.x.toFixed(2) + 'px,0,' + q.z.toFixed(2) + 'px)'
      const l = pages.current[i * 2]
      const r = pages.current[i * 2 + 1]
      if (l) {
        l.style.opacity = centre ? String(leftShown) : ''
        l.style.transform = 'rotateY(' + q.left.toFixed(2) + 'deg)'
        l.style.setProperty('--jsc-s', q.shadeLeft.toFixed(3))
      }
      if (r) {
        r.style.transform = 'rotateY(' + q.right.toFixed(2) + 'deg)'
        r.style.setProperty('--jsc-s', q.shadeRight.toFixed(3))
      }
    }
  }, [])

  const frame = React.useCallback(
    (t: number) => {
      raf.current = 0
      const tw = tween.current
      if (tw) {
        const k = tw.dur > 0 ? clamp((t - tw.t0) / tw.dur, 0, 1) : 1
        pos.current = tw.from + (tw.to - tw.from) * tw.ease(k)
        if (k >= 1) tween.current = null
      }
      const ot = openTween.current
      if (ot) {
        const k = ot.dur > 0 ? clamp((t - ot.t0) / ot.dur, 0, 1) : 1
        open.current = ot.from + (ot.to - ot.from) * k
        if (k >= 1) {
          openTween.current = null
          ot.done?.()
        }
      }
      paint()
      if (tween.current || openTween.current) raf.current = requestAnimationFrame(frame)
    },
    [paint],
  )

  const kick = React.useCallback(() => {
    if (!raf.current) raf.current = requestAnimationFrame(frame)
  }, [frame])

  const openTo = React.useCallback(
    (to: number, done?: () => void) => {
      const dur = reducedRef.current ? 0 : Math.abs(to - open.current) * 1100
      openTween.current = { from: open.current, to, t0: performance.now(), dur, done }
      kick()
    },
    [kick],
  )

  // Open the book once it is on screen; shut it before closing.
  React.useEffect(() => {
    const id = window.setTimeout(() => openTo(1), 260)
    return () => window.clearTimeout(id)
  }, [openTo])
  const onCloseRef = React.useRef(onClose)
  onCloseRef.current = onClose
  const shut = React.useCallback(() => {
    setZoom(null)
    if (openTween.current?.to === 0) return
    openTo(0, () => onCloseRef.current?.())
  }, [openTo])
  React.useEffect(() => {
    if (!closeRef) return
    closeRef.current = shut
    return () => {
      closeRef.current = null
    }
  }, [closeRef, shut])

  const go = React.useCallback(
    (to: number, ease = easeInOut) => {
      const next = clamp(to, 0, Math.max(0, n - 1))
      if (next !== target.current) {
        target.current = next
        setIndex(next)
        onIndexRef.current?.(next)
      }
      const dur = reducedRef.current ? 0 : durationFor(Math.abs(next - pos.current))
      tween.current = { from: pos.current, to: next, t0: performance.now(), dur, ease }
      kick()
    },
    [n, kick],
  )

  React.useEffect(() => {
    if (jump) go(jump.to)
  }, [jump, go])

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => {
      reducedRef.current = mq.matches
      setReduced(mq.matches)
    }
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // Measure once per resize and cache it; the per-frame paint reads only the cache.
  React.useEffect(() => {
    const stage = stageRef.current
    const root = rootRef.current
    if (!stage || !root) return
    const ro = new ResizeObserver(([entry]) => {
      const { width: sw, height: sh } = entry.contentRect
      const w = spreadWidth(sw, sh, bareRef.current)
      width.current = w
      root.style.setProperty('--jsc-w', w + 'px')
      root.style.setProperty(
        '--jsc-h',
        Math.round(w / spreadAspect(sw, sh, bareRef.current)) + 'px',
      )
      paint()
    })
    ro.observe(stage)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf.current)
      raf.current = 0
    }
  }, [paint])

  React.useEffect(() => {
    if (pos.current > n - 1) go(n - 1)
    else paint()
  }, [n, go, paint])

  // Turns pages on its own until someone touches it; pauses off-screen and in a hidden tab.
  React.useEffect(() => {
    const root = rootRef.current
    if (!autoPlay || reduced || n < 2 || !root) return
    let visible = true
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    })
    io.observe(root)
    const id = window.setInterval(() => {
      if (touched.current || !visible || document.hidden || drag.current) return
      go(target.current >= n - 1 ? 0 : target.current + 1)
    }, autoPlay)
    return () => {
      window.clearInterval(id)
      io.disconnect()
    }
  }, [autoPlay, reduced, n, go])

  const stop = () => {
    touched.current = true
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || n < 1 || open.current < 1) return
    stop()
    tween.current = null
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      from: pos.current,
      lastX: e.clientX,
      lastT: e.timeStamp,
      v: 0,
      moved: false,
    }
  }

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    const w = width.current
    if (!d || d.id !== e.pointerId || !w) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      setDragging(true)
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    }
    if (!d.moved) return
    const dt = Math.max(1, e.timeStamp - d.lastT)
    d.v = d.v * 0.6 + (-(e.clientX - d.lastX) / (w * 0.42) / (dt / 1000)) * 0.4
    d.lastX = e.clientX
    d.lastT = e.timeStamp
    pos.current = clamp(d.from - dx / (w * 0.42), -0.3, n - 0.7)
    kick()
  }

  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    setDragging(false)
    if (d.moved) {
      go(settle(pos.current, d.v, n), easeOut)
      return
    }
    const hit = (e.target as HTMLElement).closest('[data-i]')
    const i = hit ? Number(hit.getAttribute('data-i')) : target.current
    const z = (e.target as HTMLElement).closest('[data-z]')?.getAttribute('data-z')
    if (i === target.current && z) {
      const s = spreads[i]
      const k = Number(z.slice(1))
      const found = z[0] === 'p' ? s.prints?.[k]?.zoom : s.notes?.[k]?.zoom
      if (found) setZoom(found)
      return
    }
    go(i)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && zoom) {
      e.preventDefault()
      e.stopPropagation()
      setZoom(null)
      return
    }
    const map: Record<string, number> = {
      ArrowRight: 1,
      ArrowDown: 1,
      PageDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
      PageUp: -1,
    }
    if (e.target !== e.currentTarget) return
    if (e.key in map) go(target.current + map[e.key])
    else if (e.key === 'Home') go(0)
    else if (e.key === 'End') go(n - 1)
    else return
    e.preventDefault()
    stop()
  }

  // Trackpads swipe sideways; a vertical wheel is left to scroll the page.
  const wheel = React.useRef({ acc: 0, at: 0 })
  React.useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      const w = wheel.current
      w.acc += e.deltaX
      if (Math.abs(w.acc) < 40 || e.timeStamp - w.at < 320) return
      touched.current = true
      w.at = e.timeStamp
      go(target.current + (w.acc > 0 ? 1 : -1))
      w.acc = 0
    }
    stage.addEventListener('wheel', onWheel, { passive: true })
    return () => stage.removeEventListener('wheel', onWheel)
  }, [go])

  const current = spreads[index]
  const pagesLabel = meta ?? n * 2 + ' Pages'

  return (
    <div
      ref={rootRef}
      className={'jsc-root' + (className ? ' ' + className : '')}
      data-bare={bare ? '' : undefined}
      style={{ height }}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={title}
      onKeyDown={onKeyDown}
    >
      <style>{CSS}</style>
      {onClose ? (
        <button
          ref={closeBtn}
          type="button"
          className="jsc-btn jsc-x"
          aria-label="Close"
          onClick={shut}
        >
          <X />
        </button>
      ) : null}
      {bare ? null : (
        <div className="jsc-head">
          <h2 className="jsc-title">{title}</h2>
          <div className="jsc-meta">{pagesLabel}</div>
        </div>
      )}

      <div
        ref={stageRef}
        className="jsc-stage"
        data-drag={dragging ? '' : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="jsc-floor" aria-hidden="true" />
        <div className="jsc-view">
          <div className="jsc-scene" ref={sceneRef}>
            <div className="jsc-cover" ref={coverRef} aria-hidden="true">
              <div className="jsc-cover-f">
                <b>{title}</b>
                <i>Learn it all, not know it all.</i>
              </div>
              <div className="jsc-cover-b" />
            </div>
            {spreads.map((s, i) => (
              <div
                key={s.id ?? i}
                ref={(el) => {
                  items.current[i] = el
                }}
                className="jsc-item"
                data-i={i}
                data-cur={i === index ? '' : undefined}
                role="group"
                aria-roledescription="spread"
                aria-label={(s.label ?? 'Spread ' + (i + 1)) + ', ' + (i + 1) + ' of ' + n}
                aria-hidden={i !== index}
              >
                {s.alt ? <span className="jsc-sr">{s.alt}</span> : null}
                {(['l', 'r'] as const).map((side, k) => (
                  <div
                    key={side}
                    ref={(el) => {
                      pages.current[i * 2 + k] = el
                    }}
                    className="jsc-page"
                    data-side={side}
                  >
                    <Sheet spread={s} />
                    <div className="jsc-gutter" />
                    <div className="jsc-shade" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {bare ? null : (
        <div className="jsc-bar">
          <button
            type="button"
            className="jsc-btn"
            aria-label="Previous page"
            disabled={index === 0}
            onClick={() => {
              stop()
              go(target.current - 1)
            }}
          >
            <ArrowLeft />
          </button>
          {extras}
          <button
            type="button"
            className="jsc-btn"
            aria-label="Next page"
            disabled={index === n - 1}
            onClick={() => {
              stop()
              go(target.current + 1)
            }}
          >
            <ArrowRight />
          </button>
        </div>
      )}

      {zoom ? (
        <div
          className="jsc-zoom"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) setZoom(null)
          }}
        >
          <div className="jsc-zcard" role="dialog" aria-label={zoom.title ?? 'Note'}>
            <button
              type="button"
              className="jsc-zx"
              aria-label="Close note"
              autoFocus
              onClick={() => setZoom(null)}
            >
              <X />
            </button>
            {zoom.title ? <h3>{zoom.title}</h3> : null}
            {zoom.images?.length ? (
              <div className="jsc-zimgs">
                {zoom.images.map((src) => (
                  <img key={src} src={src} alt="" draggable={false} />
                ))}
              </div>
            ) : null}
            {zoom.text ? <p>{zoom.text}</p> : null}
            {zoom.links?.length || (zoom.play !== undefined && onPlay) ? (
              <div className="jsc-zacts">
                {zoom.play !== undefined && onPlay ? (
                  <button type="button" onClick={() => onPlay(zoom.play!)}>
                    <Play /> Play this stop
                  </button>
                ) : null}
                {zoom.links?.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    download={l.download || undefined}
                    target={l.download || l.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noreferrer"
                  >
                    {l.download ? <Download /> : <ArrowUpRight />} {l.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <p className="jsc-sr" aria-live="polite">
        {current
          ? (current.label ?? 'Spread ' + (index + 1)) + ', ' + (index + 1) + ' of ' + n
          : ''}
      </p>
    </div>
  )
}
