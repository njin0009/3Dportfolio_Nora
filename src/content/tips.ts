/** What Nora says when a viewer taps her: short how-to tips for the page they are on. */
const cover = [
  'Hi! Tap me on any page for tips.',
  'Tap a floating bubble to open that part of my profile.',
  'Start the journey to follow my career one stop at a time.',
  'Scroll, use ← →, or tap the icons at the bottom to move between stops.',
  'Projects shows my work as discs. Drag them sideways to browse.',
  'Résumé has everything on one page, plus a PDF to download.',
]
const start = [
  'This is where it started.',
  'Press Next stop, scroll or use → to keep travelling.',
  'Tap the stop name at the bottom to open the career map.',
]
const chapter = [
  'Pick A or B. What would you have done?',
  'Then open the story for the full STAR version.',
  'Bubbles open what I shipped here.',
  'Scroll or use ← → to move to another stop.',
]

export function tipsFor(level: number) {
  if (level === 0) return start
  if (level === 6) return cover
  return chapter
}
