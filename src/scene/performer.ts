import * as T from 'three'
import { type Parent, group, box, orb, ring, cyl, rod, navy, white, gold, bake } from './kit'

const hair = '#211d35',
  screen = '#101631',
  cyan = '#66fff5'
const uniforms = ['#347369', '#ea5435', '#8154b9', '#2266cb', '#237a91', '#5445b4', '#e0567a']

// Hands are targets in the character's local space. Two rigid links meet at the elbow.
function arm(parent: Parent, side: number, colour: string) {
  const shoulder = new T.Vector3(side * 0.49, 1.05, 0)
  const joint = new T.Vector3(),
    end = new T.Vector3(),
    direction = new T.Vector3()
  const axis = new T.Vector3(0, 1, 0)
  const sleeve = cyl(parent, colour, 0, 0, 0, 0.135, 1, 0.17)
  const cuff = cyl(parent, white, 0, 0, 0, 0.135, 1, 0.116)
  const elbow = orb(parent, navy, 0, 0, 0, 0.147)
  const hand = orb(parent, '#394569', 0, 0, 0, 0.167)
  orb(parent, colour, shoulder.x, shoulder.y, 0, 0.185)
  function join(part: T.Mesh, a: T.Vector3, b: T.Vector3) {
    direction.subVectors(b, a)
    part.scale.y = direction.length()
    part.position.lerpVectors(a, b, 0.5)
    part.quaternion.setFromUnitVectors(axis, direction.normalize())
  }
  return (x: number, y: number, z: number) => {
    end.set(x, y, z)
    joint.lerpVectors(shoulder, end, 0.5)
    joint.x += side * 0.145
    joint.y -= 0.2
    elbow.position.copy(joint)
    hand.position.copy(end)
    join(sleeve, shoulder, joint)
    join(cuff, joint, end)
  }
}

export function nora(root: Parent, stage: number, x: number, y: number, z: number, yaw: number) {
  const actor = group(root, x, y, z, yaw)
  const suit = uniforms[stage]
  const torso = group(actor)
  for (const side of [-1, 1]) {
    cyl(torso, navy, side * 0.26, 0.31, 0, 0.15, 0.47)
    box(torso, white, side * 0.26, 0.17, 0.09, 0.45, 0.31, 0.61, 0.13)
    box(torso, suit, side * 0.26, 0.09, 0.09, 0.46, 0.12, 0.61, 0.05)
  }
  box(torso, suit, 0, 0.83, 0, 0.94, 0.94, 0.75, 0.24)
  box(torso, white, 0, 0.91, 0.37, 0.31, 0.65, 0.055, 0.025)
  for (const s of [-1, 1]) {
    box(torso, navy, s * 0.23, 0.96, 0.397, 0.19, 0.58, 0.06, 0.03).rotation.z = -s * 0.38
  }
  box(torso, gold, -0.32, 0.81, 0.406, 0.19, 0.12, 0.03, 0.02)
  if (stage >= 2) {
    for (const s of [-1, 1]) rod(torso, '#ffac39', [s * 0.3, 1.26, 0.44], [0, 0.81, 0.46], 0.027)
    box(torso, white, 0, 0.73, 0.46, 0.22, 0.25, 0.04, 0.03)
    box(torso, suit, 0, 0.77, 0.49, 0.15, 0.055, 0.01)
  }
  if (stage >= 3)
    for (let i = 0; i < 3; i++) box(torso, cyan, 0.29, 0.63 + i * 0.09, 0.4, 0.14, 0.033, 0.03)
  bake(torso)
  const head = group(actor, 0, 1.96, 0)
  box(head, hair, 0, 0.045, -0.16, 1.99, 1.64, 1.48, 0.59)
  box(head, '#ffe6d6', 0, -0.045, 0.125, 1.78, 1.36, 1.39, 0.49)
  box(head, screen, 0, -0.08, 0.478, 1.63, 1.095, 0.83, 0.4)
  // Chin-length bob with an asymmetric part and two swept locks.
  for (const s of [-1, 1]) {
    orb(head, hair, s * 0.825, -0.12, 0.07, 0.24, 0.72, 0.55, 2).rotation.z = s * 0.13
    orb(head, hair, s * 0.42, 0.55, 0.35, 0.64, 0.34, 0.54, 2).rotation.z = -s * 0.31
    orb(head, '#ff917f', s * 0.52, -0.24, 0.879, 0.104, 0.04, 0.02)
    cyl(head, gold, s * 0.975, -0.235, 0.26, 0.13, 0.09).rotation.z = Math.PI / 2
    if (stage >= 1) {
      cyl(head, navy, s * 0.994, -0.04, 0.1, 0.345, 0.23, 0.345, 32).rotation.z = Math.PI / 2
      cyl(head, suit, s * 1.12, -0.04, 0.1, 0.264, 0.065, 0.264, 32).rotation.z = Math.PI / 2
      cyl(head, gold, s * 1.16, -0.04, 0.1, 0.13, 0.04).rotation.z = Math.PI / 2
    }
  }
  orb(head, '#322a46', -0.33, 0.51, 0.685, 0.64, 0.2, 0.23, 2).rotation.z = 0.39
  orb(head, hair, 0.54, 0.49, 0.67, 0.48, 0.17, 0.21, 2).rotation.z = -0.51
  for (let i = 0; i < 8; i++) {
    const u = (i - 4) * 0.039,
      v = u + 0.039
    rod(head, cyan, [u, -0.34 + u * u * 3, 0.901], [v, -0.34 + v * v * 3, 0.901], 0.021)
  }
  if (stage >= 1) {
    rod(head, navy, [1.08, -0.15, 0.13], [0.88, -0.42, 0.78], 0.037)
    rod(head, navy, [0.88, -0.42, 0.78], [0.62, -0.42, 0.91], 0.037)
    orb(head, navy, 0.6, -0.42, 0.92, 0.098)
  }
  if (stage >= 3) {
    rod(head, gold, [0.67, 0.56, 0], [0.85, 0.98, 0], 0.04)
    orb(head, cyan, 0.85, 1, 0, 0.113)
  }
  if (stage >= 4) {
    box(head, suit, 0, 0.82, 0, 1.53, 0.14, 0.43, 0.07)
    for (const i of [-1, 0, 1]) orb(head, cyan, i * 0.18, 0.84, 0.22, 0.055)
  }
  if (stage === 5 || stage === 6) {
    for (const s of [-1, 1]) ring(head, gold, s * 0.338, -0.076, 0.923, 0.274, 0.024)
    rod(head, gold, [-0.065, -0.06, 0.924], [0.065, -0.06, 0.924], 0.022)
  }
  bake(head)
  const eyes = [-1, 1].map((s) => orb(head, cyan, s * 0.335, -0.068, 0.896, 0.073, 0.154, 0.04, 2))
  const left = arm(actor, -1, suit),
    right = arm(actor, 1, suit)
  return {
    actor,
    left,
    right,
    look(t: number, turn: number, down: number) {
      head.rotation.set(down + 0.026 * Math.sin(t * 2.4), turn, 0.038 * Math.sin(t * 1.75), 'YXZ')
      head.position.y = 1.96 + 0.028 * Math.sin(t * 2.4)
      for (const eye of eyes)
        eye.scale.y = 0.154 * (1 - 0.94 * Math.pow(Math.max(0, Math.cos(t * 1.63 + 1)), 140))
    },
  }
}
