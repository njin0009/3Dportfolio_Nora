import * as T from 'three'
import {
  type Parent,
  group,
  box,
  orb,
  cyl,
  rod,
  ring,
  shadow,
  shape,
  bake,
  navy,
  white,
  gold,
} from './kit'
import { nora } from './performer'

const mint = '#65f2d3',
  night = '#192347',
  berry = '#ff5e60',
  paper = '#fff1ce',
  brass = '#eda554'
type Update = (time: number, answered: boolean) => void
const accents = ['#ffb04e', '#ff754e', '#ff9aba', '#62e5ff', '#57f2d4', '#c1a8ff', '#ffd166']

function sign(
  p: Parent,
  text: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  bg = night,
  ink = white,
) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = Math.max(48, Math.round((512 * h) / w))
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 512, canvas.height)
  ctx.fillStyle = ink
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = 'bold ' + Math.floor(canvas.height * 0.66) + 'px Arial'
  ctx.fillText(text, 256, canvas.height * 0.535, 465)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  const mesh = shape(p, new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map }), x, y, z)
  mesh.castShadow = false
  return mesh
}
function desk(p: Parent, w: number, z: number, h: number, colour: string) {
  box(p, colour, 0, h, z, w, 0.2, 1.26, 0.09)
  for (const s of [-1, 1]) {
    box(p, navy, s * (w / 2 - 0.32), h * 0.5, z, 0.26, h, 1, 0.06)
    box(p, brass, s * (w / 2 - 0.32), 0.12, z, 0.36, 0.2, 1.1, 0.05)
  }
}
function page(p: Parent, x: number, y: number, z: number) {
  box(p, paper, x, y, z, 1.06, 0.065, 0.82, 0.026)
  for (let i = 0; i < 4; i++)
    box(p, '#8191ab', x - 0.09, y + 0.04, z - 0.25 + i * 0.155, 0.66, 0.012, 0.036)
}
function archive(p: Parent, live: Parent): Update {
  const robot = nora(live, 0, 0, 0, -0.26, -0.09)
  desk(p, 4.85, 0.84, 0.85, '#a25235')
  for (const s of [-1, 1]) shadow(p, s * 2.1, 0.84, 1.5, 2, 0.026)
  shadow(p, -2, -0.94, 3.9, 2.46, 0.027)
  for (const x of [-2.54, -1.42]) {
    box(p, '#774331', x, 1.28, -1.06, 1.14, 2.56, 1.14, 0.095)
    for (let i = 0; i < 4; i++) {
      const y = 0.34 + i * 0.62
      box(p, '#bc7040', x, y, -0.47, 1.03, 0.55, 0.115, 0.046)
      box(p, brass, x, y, -0.38, 0.46, 0.21, 0.076, 0.032)
      box(p, paper, x, y, -0.334, 0.33, 0.106, 0.022)
    }
  }
  for (let i = 0; i < 7; i++) {
    const h = 0.57 + (i % 3) * 0.106
    box(
      p,
      [night, '#398374', '#de6849'][i % 3],
      -3 + i * 0.3,
      2.56 + h / 2,
      -1.05,
      0.28,
      h,
      0.76,
      0.02,
    )
    box(p, gold, -3 + i * 0.3, 2.68, -0.654, 0.18, 0.04, 0.024)
  }
  const lamp = group(p, 2.08, 0.95, 0.58)
  cyl(lamp, brass, 0, 0.085, 0, 0.32, 0.16)
  rod(lamp, brass, [0, 0.15, 0], [0.31, 1.22, 0], 0.065)
  rod(lamp, brass, [0.31, 1.22, 0], [-0.32, 1.69, 0], 0.065)
  const shade = group(lamp, -0.44, 1.52, 0)
  shade.rotation.z = -0.42
  cyl(shade, '#1c856b', 0, 0, 0, 0.52, 0.45, 0.24, 32)
  cyl(shade, gold, 0, -0.215, 0, 0.53, 0.055, 0.53, 32)
  orb(shade, '#fff0a5', 0, -0.23, 0, 0.25, 0.14, 0.25)
  for (let i = 0; i < 4; i++) {
    const b = group(p, -1.67, 1.045 + i * 0.205, 0.88, (i % 2) * 0.14)
    box(b, i % 2 ? '#235851' : '#942f31', 0, 0, 0, 1.19, 0.2, 0.88, 0.04)
    box(b, paper, 0, 0, 0.04, 1.12, 0.136, 0.84)
  }
  page(p, -0.29, 0.99, 0.94)
  page(p, 0.81, 0.99, 0.94)
  sign(p, 'DONGFENG   /   2021', 0, 0.764, 1.484, 2.1, 0.3, '#613620', '#ffe79b')
  const stamp = group(live, 0.58, 1.1, 0.95)
  box(stamp, night, 0, 0, 0, 0.49, 0.115, 0.33, 0.04)
  cyl(stamp, berry, 0, 0.154, 0, 0.113, 0.26, 0.153)
  orb(stamp, berry, 0, 0.29, 0, 0.173, 0.09, 0.14)
  const seal = ring(live, '#db3b37', 0.58, 1.05, 0.95, 0.14, 0.035)
  seal.rotation.x = -Math.PI / 2
  return (t) => {
    const lift = Math.min(1, (1 - Math.cos(t * 3.15)) * 1.65)
    stamp.position.y = 1.11 + 0.42 * lift
    seal.visible = Math.sin(t * 3.15) > 0
    robot.right(0.61, stamp.position.y + 0.25, 1.19)
    robot.left(-0.46, 1.18, 1.1)
    robot.look(t, 0.15 * Math.sin(t * 1.5), 0.23 - 0.09 * lift)
  }
}

function cockpit(p: Parent, live: Parent): Update {
  const orange = '#f35024'
  const robot = nora(live, 1, -0.32, 0.75, -0.2, 0.01)
  shadow(p, 0, 0, 6.4, 5.3, 0.03)
  // Open cutaway of the test vehicle. The wheel and both hands share one angle.
  box(p, navy, 0, 0.52, 0, 4.05, 0.46, 3.56, 0.21)
  box(p, orange, 0, 0.78, 0, 4.2, 0.54, 3.55, 0.24)
  box(p, night, 0, 1.045, 0, 3.55, 0.11, 2.92, 0.045)
  box(p, navy, -0.32, 1.39, -0.86, 1.62, 1.63, 0.49, 0.21)
  box(p, orange, 0, 1.21, 1.28, 4.24, 0.59, 1.43, 0.26)
  box(p, orange, 0, 0.92, 1.78, 4.04, 0.74, 0.73, 0.29)
  box(p, night, 0, 0.84, 2.138, 2.7, 0.33, 0.1, 0.046)
  sign(p, 'P417', 0, 0.842, 2.201, 0.97, 0.27)
  for (const s of [-1, 1]) {
    box(p, orange, s * 1.92, 1.19, -0.28, 0.4, 0.63, 2.75, 0.18)
    box(p, night, s * 2.18, 1.55, 0.64, 0.56, 0.28, 0.36, 0.12)
    box(p, '#fff9a6', s * 1.58, 1.21, 2.064, 0.68, 0.155, 0.11, 0.05)
    for (const z of [-1.08, 1.13]) {
      cyl(p, '#171b2a', s * 1.97, 0.58, z, 0.55, 0.39, 0.55, 32).rotation.z = Math.PI / 2
      cyl(p, '#9fb3d5', s * 2.18, 0.58, z, 0.344, 0.039, 0.344, 32).rotation.z = Math.PI / 2
      cyl(p, night, s * 2.21, 0.58, z, 0.18, 0.044).rotation.z = Math.PI / 2
    }
    for (let i = 0; i < 4; i++) box(p, white, s * 2.75, 0.026, -1.5 + i, 0.108, 0.035, 0.55)
  }
  const wheel = group(live, -0.32, 1.83, 0.89)
  wheel.rotation.x = -0.28
  const rim = group(wheel)
  ring(rim, night, 0, 0, 0, 0.548, 0.079)
  for (const a of [0, Math.PI, Math.PI * 1.5])
    rod(rim, navy, [0, 0, 0], [0.51 * Math.cos(a), 0.51 * Math.sin(a), 0], 0.062)
  orb(rim, gold, 0, 0.545, 0, 0.081)
  cyl(rim, navy, 0, 0, 0, 0.19, 0.18).rotation.x = Math.PI / 2
  bake(rim)
  const panel = group(p, 1.25, 2.04, 0.93, 0.15)
  box(panel, navy, 0, 0, 0, 1.51, 1.29, 0.18, 0.09)
  sign(panel, 'ECARX', 0, 0.387, 0.103, 1.23, 0.31, night, '#81ffec')
  for (let i = 0; i < 3; i++)
    box(
      panel,
      i === 1 ? gold : mint,
      -0.18 + i * 0.07,
      0.14 - i * 0.147,
      0.11,
      0.75 + i * 0.15,
      0.045,
      0.02,
    )
  const progress = box(live, mint, 1.25, 1.65, 1.07, 1.04, 0.095, 0.029)
  progress.rotation.y = 0.15
  const cones = group(p, -2.46, 0, 1.82)
  box(cones, orange, 0, 0.07, 0, 0.73, 0.14, 0.73, 0.045)
  cyl(cones, orange, 0, 0.53, 0, 0.32, 0.88, 0.077)
  cyl(cones, white, 0, 0.58, 0, 0.213, 0.158, 0.167)
  return (t, answered) => {
    const a = 0.48 * Math.sin(t * 2)
    rim.rotation.z = a
    const dx = 0.55 * Math.cos(a),
      dy = 0.53 * Math.sin(a)
    robot.left(-dx, 1.08 - dy, 1.09 + 0.14 * Math.sin(a))
    robot.right(dx, 1.08 + dy, 1.09 - 0.14 * Math.sin(a))
    robot.look(t, 0.08 + 0.34 * Math.max(0, Math.sin(t * 1.72)), 0.1)
    progress.scale.x = answered ? 1 : 0.18 + 0.82 * ((t * 0.34) % 1)
    progress.position.x = 1.27 - 0.516 * (1 - progress.scale.x)
    progress.position.z = 1.07 + 0.077 * (1 - progress.scale.x)
  }
}

function interviews(p: Parent, live: Parent): Update {
  const robot = nora(live, 2, 0, 0, -0.73, 0.06)
  cyl(p, '#674271', 0, 0.48, 0.7, 0.42, 0.93, 0.32)
  cyl(p, '#efaa65', 0, 0.941, 0.7, 1.94, 0.22, 1.94, 48)
  cyl(p, '#ffdeaa', 0, 1.044, 0.7, 1.88, 0.046, 1.88, 48)
  page(p, 0.03, 1.112, 0.4)
  const guests: T.Group[] = [],
    bubbles: T.Group[] = []
  for (const s of [-1, 1]) {
    const x = s * 2.16,
      colour = s < 0 ? '#3a9fb2' : '#ec6e6b'
    const guest = group(p, x, 0, 0.88, -s * 1.16)
    shadow(guest, 0, 0, 1.78, 1.4, 0.027)
    cyl(guest, navy, 0, 0.28, 0, 0.13, 0.52)
    cyl(guest, colour, 0, 0.56, 0, 0.54, 0.17)
    box(guest, colour, 0, 0.96, 0, 0.86, 0.88, 0.71, 0.25)
    const head = group(live, x, 1.7, 0.88, -s * 1.03)
    orb(head, s < 0 ? '#ce845c' : '#ffcb9e', 0, 0, 0, 0.54, 0.58, 0.52, 2)
    orb(head, s < 0 ? '#422a3a' : '#a45029', 0, 0.27, -0.09, 0.598, 0.426, 0.561, 2)
    for (const d of [-1, 1]) orb(head, night, d * 0.186, -0.04, 0.485, 0.042, 0.072, 0.04)
    if (s === 1) orb(head, '#a45029', 0, 0.42, -0.48, 0.29)
    bake(head)
    guests.push(head)
    const talk = group(live, x, 2.99, 0.64)
    box(talk, white, 0, 0, 0, 1.28, 0.72, 0.28, 0.19)
    box(talk, white, s * 0.22, -0.3, 0, 0.29, 0.29, 0.12).rotation.z = 0.78
    for (let i = -1; i < 2; i++) orb(talk, colour, i * 0.247, 0, 0.15, 0.081)
    bake(talk)
    bubbles.push(talk)
  }
  const pencil = group(live)
  cyl(pencil, gold, 0, 0.24, 0, 0.046, 0.48)
  cyl(pencil, navy, 0, -0.041, 0, 0.004, 0.089, 0.045)
  pencil.rotation.z = -0.5
  for (let i = 0; i < 4; i++)
    box(
      p,
      [mint, berry, gold, '#9d7df3'][i],
      -0.94 + i * 0.62,
      1.08,
      1.57,
      0.48,
      0.03,
      0.44,
    ).rotation.y = i * 0.16 - 0.23
  return (t) => {
    const talk = Math.sin(t * 1.65)
    for (let i = 0; i < 2; i++) {
      const active = (i ? 1 : -1) * talk
      bubbles[i].scale.setScalar(0.78 + 0.23 * active)
      bubbles[i].position.y = 2.88 + 0.14 * active
      guests[i].rotation.x = 0.1 * Math.sin(5 * t) * Math.max(active, 0)
    }
    pencil.position.set(0.18 + 0.111 * Math.sin(10 * t), 1.25, 0.42 + 0.1 * Math.sin(3 * t))
    robot.right(pencil.position.x + 0.18, 1.43, pencil.position.z + 0.74)
    robot.left(-0.42, 1.29, 1)
    robot.look(t, 0.49 * talk, 0.13 + 0.16 * Math.cos(t * 3.3))
  }
}

function compare(p: Parent, live: Parent): Update {
  const robot = nora(live, 3, -1.19, 0.03, 0.17, 0.38)
  const station = group(p, 1.35, 0, -0.53, -0.15)
  box(station, navy, 0, 0.71, 0, 0.39, 1.45, 0.42, 0.07)
  box(station, night, 0, 0.13, 0, 2.21, 0.25, 1.16, 0.11)
  box(station, '#3762d9', 0, 2.27, 0, 3.3, 2.8, 0.36, 0.17)
  box(station, night, 0, 2.27, 0.16, 3.16, 2.64, 0.175, 0.095)
  sign(station, 'PathwayIQ', 0, 3.241, 0.26, 2.71, 0.438)
  const bars: T.Group[] = []
  for (const s of [-1, 1]) {
    const x = s * 0.742
    const colour = s < 0 ? mint : '#ffbe62'
    box(station, white, x, 2.033, 0.266, 1.36, 1.817, 0.065, 0.06)
    sign(station, s < 0 ? 'Career A' : 'Career B', x, 2.69, 0.302, 1.27, 0.342, white, night)
    for (let i = 0; i < 3; i++) {
      const y = 1.48 + i * 0.355
      box(station, '#ccd8ed', x, y, 0.304, 1.05, 0.154, 0.034)
      const pos = new T.Vector3(x - 0.523, y, 0.333)
        .applyAxisAngle(new T.Vector3(0, 1, 0), station.rotation.y)
        .add(station.position)
      const pivot = group(live, pos.x, pos.y, pos.z, station.rotation.y)
      box(pivot, colour, 0.52, 0, 0, 1.04, 0.16, 0.035)
      bars.push(pivot)
    }
  }
  const console = group(p, -0.92, 0, 1.39, 0.24)
  shadow(console, 0, 0, 4.31, 2.23, 0.029)
  shadow(station, 0, 0, 3.96, 2.83, 0.027)
  desk(console, 2.74, 0, 0.785, '#3465ab')
  box(console, navy, 0, 0.927, 0, 1.98, 0.11, 0.8, 0.045)
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 9; j++)
      box(
        console,
        i === 1 && j === 8 ? gold : white,
        (j - 4) * 0.21,
        1,
        (i - 1) * 0.226,
        0.173,
        0.059,
        0.18,
        0.018,
      )
  sign(console, '238   CAREERS', 0, 0.75, 0.65, 1.994, 0.29)
  return (t, answered) => {
    robot.look(t, 0.34 + 0.18 * Math.sin(t * 1.8), 0.19 + 0.19 * Math.cos(t * 2))
    robot.left(-0.44, 1.12 + 0.13 * Math.max(0, Math.sin(10 * t)), 1.13)
    robot.right(0.39, 1.12 + 0.13 * Math.max(0, -Math.sin(10 * t)), 1.17)
    bars.forEach(
      (b, i) =>
        (b.scale.x =
          [0.45, 0.91, 0.62, 0.83, 0.39, 0.78][i] *
          (answered ? 1 : 0.82 + 0.18 * Math.sin(t * 2.6 + i))),
    )
  }
}

function relay(p: Parent, live: Parent): Update {
  const robot = nora(live, 4, -0.43, 0, 0.35, -0.36)
  shadow(p, -0.43, 0.43, 2.57, 1.65, 0.033)
  shadow(p, 1.46, 1.14, 2.92, 1.96, 0.026)
  for (let j = 0; j < 2; j++) {
    const rack = group(p, -2.31 + j * 0.79, 0, -0.85 + j * -0.73, 0.21)
    const h = 2.76 + j * 0.56
    box(rack, '#355182', 0, h / 2, 0, 1.19, h, 1.2, 0.086)
    for (let i = 0; i < 5 + j; i++) {
      const y = 0.37 + i * 0.5
      box(rack, night, 0, y, 0.61, 1, 0.4, 0.09, 0.046)
      for (let k = 0; k < 3; k++)
        orb(rack, k === 0 ? gold : mint, 0.095 + k * 0.134, y, 0.663, 0.041)
      for (let k = 0; k < 4; k++)
        box(rack, '#537197', -0.381 + k * 0.084, y, 0.664, 0.036, 0.18, 0.02)
    }
    sign(rack, 'SERVER', 0, h - 0.227, 0.675, 1, 0.28)
  }
  const cloud = group(p, 1.88, 2.77, -0.37)
  for (const [x, y, r] of [
    [-0.68, 0, 0.56],
    [0.61, 0.06, 0.63],
    [-0.12, 0.34, 0.78],
  ])
    orb(cloud, '#cceaff', x, y, 0, r, r, 0.51, 2)
  box(cloud, '#cceaff', 0, -0.24, 0, 1.6, 0.62, 0.88, 0.23)
  sign(cloud, 'AI', 0, 0.046, 0.55, 0.82, 0.49, '#d5faff', night)
  // A physical patch bay and a pulsing cable connect the app, server and model.
  box(p, navy, 1.46, 0.68, 1.14, 1.58, 1.38, 0.86, 0.16)
  sign(p, 'APP', 1.46, 0.91, 1.583, 1.27, 0.42)
  for (let i = 0; i < 4; i++) box(p, mint, 0.98 + i * 0.32, 0.43, 1.58, 0.18, 0.08, 0.06)
  const route = new T.CatmullRomCurve3(
    [
      [1.51, 1.36, 1.14],
      [1.21, 1.64, 1.44],
      [-0.88, 0.38, 1.92],
      [-2.3, 1.19, 0.1],
      [-2.45, 3.04, -0.61],
      [-0.47, 3.9, -1.1],
      [1.9, 3.15, -0.54],
    ].map((v) => new T.Vector3(...v)),
  )
  shape(p, new T.TubeGeometry(route, 68, 0.057, 8, false), '#339bbf', 0, 0, 0)
  const pulses = [0, 1, 2].map(() => orb(live, '#fff093', 0, 0, 0, 0.145))
  const plug = group(live, -1.62, 1.31, 0.7)
  box(plug, gold, 0, 0, 0, 0.46, 0.33, 0.38, 0.062)
  for (const i of [-1, 1]) box(plug, white, -0.307, i * 0.086, 0, 0.233, 0.057, 0.071)
  return (t, answered) => {
    const a = answered ? 1 : 0.5 + 0.5 * Math.sin(t * 2)
    plug.position.x = -1.32 - a * 0.46
    robot.left(-0.49 - 0.44 * a, 1.27, 0.58)
    robot.right(0.54, 0.9, 0.55)
    robot.look(t, -0.27 + 0.21 * Math.sin(t * 2), 0.17)
    pulses.forEach((pulse, i) => route.getPoint((t * 0.28 + i / 3) % 1, pulse.position))
  }
}

function audit(p: Parent, live: Parent): Update {
  const hall = group(p, 0.55, 0, -1.28, -0.19)
  box(hall, '#70558c', 0, 1.22, 0, 4.32, 2.41, 1.15, 0.05)
  for (let i = 0; i < 3; i++)
    box(hall, '#ead6c2', 0, 0.14 + i * 0.2, 0.58, 4.78 - 0.24 * i, 0.21, 1.98 - i * 0.23, 0.04)
  for (let i = 0; i < 6; i++) {
    const x = -1.93 + i * 0.77
    cyl(hall, paper, x, 1.48, 0.747, 0.137, 1.96, 0.117)
    for (const y of [0.61, 2.39]) box(hall, brass, x, y, 0.747, 0.354, 0.172, 0.375, 0.02)
  }
  box(hall, paper, 0, 2.62, 0, 4.76, 0.48, 2.05, 0.062)
  sign(hall, 'C O U N C I L', 0, 2.64, 1.033, 2.4, 0.375, '#ffedc7', '#573e67')
  const roof = new T.Shape()
  roof.moveTo(-2.47, 0)
  roof.lineTo(0, 0.88)
  roof.lineTo(2.47, 0)
  roof.closePath()
  shape(
    hall,
    new T.ExtrudeGeometry(roof, { depth: 2.1, bevelEnabled: false }),
    '#9870be',
    0,
    2.87,
    -1.05,
  )
  for (const s of [-1, 1]) rod(hall, gold, [0, 3.76, 1.05], [s * 2.49, 2.87, 1.05], 0.063)
  ring(hall, white, 0, 3.19, 1.06, 0.193, 0.055)
  const robot = nora(live, 5, -1.35, 0, 1.06, 0.24)
  shadow(p, -1.35, 1.1, 2.59, 1.68, 0.03)
  const bots: T.Group[] = []
  for (let i = 0; i < 5; i++) {
    const drone = group(live, 0.01 + i * 0.714, 0, 1.89 - i * 0.21)
    box(drone, i === 0 ? berry : '#ab98ff', 0, 0, 0, 0.622, 0.544, 0.52, 0.156)
    box(drone, night, 0, 0, 0.24, 0.47, 0.294, 0.098, 0.045)
    for (const s of [-1, 1]) orb(drone, mint, s * 0.098, 0, 0.298, 0.041, 0.072, 0.018)
    ring(drone, gold, 0, 0.36, 0, 0.202, 0.025).rotation.x = Math.PI / 2
    bake(drone)
    bots.push(drone)
  }
  const file = group(live, -0.67, 1, 2.13, -0.14)
  box(file, white, 0, 0, 0, 0.86, 1.04, 0.066, 0.025)
  sign(file, 'REVIEW', 0, 0.26, 0.04, 0.78, 0.24, '#be335b')
  for (let i = 0; i < 3; i++) box(file, '#6079a1', 0, 0.016 - i * 0.13, 0.044, 0.6, 0.04, 0.02)
  const glass = group(live)
  ring(glass, gold, 0, 0, 0, 0.315, 0.056)
  rod(glass, navy, [-0.22, -0.22, 0], [-0.56, -0.54, 0], 0.07)
  return (t, answered) => {
    const scan = Math.sin(t * 2.29)
    glass.position.set(-1.27 + 0.18 * scan, 1.27 + 0.15 * scan, 2.39)
    robot.left(-0.67 + 0.18 * scan, 0.78 + 0.15 * scan, 1.24)
    robot.right(0.54, 0.95, 0.98)
    robot.look(t, 0.166 + 0.12 * scan, 0.19)
    file.position.y = 1.04 + (answered ? 0.22 : 0)
    bots.forEach(
      (bot, i) =>
        (bot.position.y =
          0.91 + i * 0.255 + 0.09 * Math.sin(t * 2 + i) + (answered && i === 0 ? 0.39 : 0)),
    )
  }
}

// About: a cosy studio. Latte with a heart, a sleeping cat, books, a controller and a paper plane.
function studio(p: Parent, live: Parent): Update {
  const robot = nora(live, 6, -0.55, 0.03, 0.05, 0.3)
  const rug = cyl(p, '#ffcf8a', -0.3, 0.012, 0.3, 2.2, 0.05, 2.2, 48)
  rug.scale.z = 0.72
  // Low table with a latte.
  const table = group(p, 1.55, 0, 0.75)
  cyl(table, navy, 0, 0.3, 0, 0.11, 0.6)
  cyl(table, brass, 0, 0.04, 0, 0.42, 0.08, 0.42, 24)
  cyl(table, '#ffe2bd', 0, 0.64, 0, 0.92, 0.1, 0.92, 40)
  cyl(table, white, 0.1, 0.86, 0.05, 0.25, 0.34, 0.3, 24)
  cyl(table, '#b8794a', 0.1, 1.034, 0.05, 0.285, 0.012, 0.285, 24)
  for (const s of [-1, 1]) orb(table, white, 0.1 + s * 0.065, 1.045, 0.01, 0.085, 0.02, 0.085)
  box(table, white, 0.1, 1.045, 0.085, 0.12, 0.018, 0.12).rotation.y = Math.PI / 4
  ring(table, white, 0.4, 0.88, 0.05, 0.1, 0.028)
  box(table, '#ff8da1', -0.42, 0.72, 0.2, 0.42, 0.06, 0.3, 0.02).rotation.y = 0.4
  // Books, stacked.
  for (let i = 0; i < 4; i++)
    box(
      p,
      [berry, mint, '#9d7df3', gold][i],
      2.2 - i * 0.03,
      0.1 + i * 0.17,
      -1.55,
      1.05 - i * 0.1,
      0.16,
      0.72,
      0.03,
    ).rotation.y = i * 0.18 - 0.2
  // A sleeping cat on a cushion.
  const cat = group(p, -2.25, 0, -1.2, 0.5)
  cyl(cat, '#7c6cf0', 0, 0.1, 0, 0.7, 0.2, 0.7, 32).scale.z = 0.8
  orb(cat, '#ffb35c', 0, 0.42, 0, 0.52, 0.3, 0.4, 2)
  orb(cat, '#ffb35c', 0.42, 0.5, 0.18, 0.26, 0.23, 0.24, 2)
  for (const s of [-1, 1]) cyl(cat, '#ffb35c', 0.48, 0.73, 0.18 + s * 0.12, 0.07, 0.15, 0.005, 6)
  for (const s of [-1, 1]) box(cat, navy, 0.64, 0.52, 0.18 + s * 0.09, 0.02, 0.018, 0.07)
  box(cat, '#e8913a', -0.05, 0.58, 0, 0.18, 0.06, 0.3)
  const tail = group(live, -2.25, 0.3, -1.2, 0.5)
  rod(tail, '#ffb35c', [-0.4, 0, 0], [-0.55, 0.05, 0.42], 0.075)
  // A game controller on the rug.
  const pad = group(p, -0.4, 0.05, 1.75, -0.3)
  box(pad, '#4b5be0', 0, 0.08, 0, 0.82, 0.16, 0.42, 0.08)
  for (const s of [-1, 1]) orb(pad, '#4b5be0', s * 0.36, 0.07, 0.12, 0.2, 0.09, 0.22)
  box(pad, white, -0.22, 0.17, 0, 0.18, 0.03, 0.05)
  box(pad, white, -0.22, 0.17, 0, 0.05, 0.03, 0.18)
  for (const [x, z, c] of [
    [0.2, -0.06, berry],
    [0.3, 0.04, mint],
  ] as const)
    orb(pad, c, x, 0.17, z, 0.045)
  // Live pieces: steam over the cup and a paper plane on a loop.
  const steam = [0, 1, 2].map((i) => orb(live, '#ffffff', 1.65, 1.3 + i * 0.25, 0.8, 0.07))
  const plane = group(live)
  const wing = new T.BufferGeometry()
  wing.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      [0, 0, 0.42, -0.3, 0, -0.25, 0, 0.06, -0.15, 0, 0, 0.42, 0.3, 0, -0.25, 0, 0.06, -0.15],
      3,
    ),
  )
  wing.computeVertexNormals()
  shape(plane, wing, new T.MeshStandardMaterial({ color: white, side: T.DoubleSide }), 0, 0, 0)
  return (t, answered) => {
    const wave = Math.sin(t * 5.2)
    robot.right(0.78 + 0.12 * wave, 2.15 + (answered ? 0.2 : 0), 0.38)
    robot.left(-0.55, 0.95, 0.5)
    robot.look(t, 0.18 + 0.1 * Math.sin(t * 0.9), 0.05)
    steam.forEach((puff, i) => {
      const k = (t * 0.45 + i / 3) % 1
      puff.position.set(1.65 + 0.06 * Math.sin(t * 3 + i), 1.25 + k * 0.85, 0.8)
      puff.scale.setScalar(0.04 + 0.1 * Math.sin(Math.PI * k))
    })
    const a = t * 0.7
    plane.position.set(2.1 * Math.cos(a), 3.05 + 0.18 * Math.sin(a * 2), 1.4 * Math.sin(a) - 0.3)
    plane.rotation.set(0.15 * Math.sin(a * 2), -a, -0.35)
    tail.rotation.y = 0.35 * Math.sin(t * 1.3)
  }
}

const build = [archive, cockpit, interviews, compare, relay, audit, studio]
export function createStage(index: number) {
  const root = new T.Group(),
    fixed = group(root),
    live = group(root)
  const accent = accents[index]
  const surface = ['#de9856', '#4a5876', '#f6c2a0', '#678ddb', '#264363', '#a893d5', '#ff9f7a'][
    index
  ]
  // Layered plinths are a ledger, a road, a table, a keyboard, a circuit, civic steps and a rug.
  if (index === 2 || index === 4 || index === 6) {
    for (const [y, r, h, c] of [
      [-0.45, 3.35, 0.4, night],
      [-0.26, 3.52, 0.1, accent],
      [-0.1, 3.64, 0.21, surface],
    ] as const) {
      cyl(fixed, c, 0, y, 0, r, h, r, 64).scale.z = 0.83
    }
  } else {
    const width = index === 1 ? 6.54 : 6.68
    box(fixed, night, 0, -0.51, 0, width - 0.32, 0.41, 5.02, 0.19)
    box(fixed, accent, 0, -0.351, 0, width - 0.12, 0.13, 5.24, 0.06)
    box(fixed, index === 0 ? paper : navy, 0, -0.203, 0, width, 0.29, 5.32, 0.121)
    box(fixed, surface, 0, -0.069, 0, width + 0.11, 0.15, 5.47, 0.075)
    if (index === 0)
      for (let i = 0; i < 10; i++) {
        const loop = ring(fixed, brass, -3.29, -0.117, -2.2 + i * 0.49, 0.233, 0.049)
        loop.rotation.z = Math.PI / 2
      }
    if (index === 1)
      for (const s of [-1, 1])
        for (let i = 0; i < 9; i++)
          box(fixed, i % 2 ? white : berry, s * 3.13, 0.04, (i - 4) * 0.6, 0.29, 0.08, 0.59)
    if (index === 3)
      for (let i = 0; i < 6; i++) box(fixed, white, 2.43, 0.05, 1.27 + i * 0.191, 0.92, 0.07, 0.088)
    if (index === 5)
      for (let i = 0; i < 3; i++)
        box(fixed, paper, 1.64, 0.056 + i * 0.069, 2.54 - i * 0.22, 2.36, 0.112, 0.31)
  }
  shadow(fixed, 0, 0.11, 7.96, 6.6, 0.018)
  const update = build[index](fixed, live)
  bake(fixed)
  update(0, false)
  return { root, update }
}
