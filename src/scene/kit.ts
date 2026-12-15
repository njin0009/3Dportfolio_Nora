import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export type Parent = T.Object3D
export type Paint = string | T.Material
export const white = '#fffaf1',
  navy = '#203556',
  gold = '#ffb11a'
export function group(p: Parent, x = 0, y = 0, z = 0, rotate = 0) {
  const g = new T.Group()
  g.position.set(x, y, z)
  g.rotation.y = rotate
  p.add(g)
  return g
}
const colors = new Map<string, T.MeshStandardMaterial>()
export function shape(p: Parent, geo: T.BufferGeometry, c: Paint, x: number, y: number, z: number) {
  if (typeof c === 'string') {
    if (!colors.has(c)) colors.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.82 }))
    c = colors.get(c)!
  }
  const m = new T.Mesh(geo, c)
  m.position.set(x, y, z)
  p.add(m)
  m.castShadow = true
  m.receiveShadow = true
  return m
}
export function box(
  p: Parent,
  c: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  r = 0,
) {
  return shape(
    p,
    r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
    c,
    x,
    y,
    z,
  )
}
export function orb(
  p: Parent,
  c: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h = w,
  d = w,
  detail = 1,
) {
  const a = shape(p, new T.DodecahedronGeometry(1, detail), c, x, y, z)
  a.scale.set(w, h, d)
  return a
}
export function cyl(
  p: Parent,
  c: Paint,
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
  top = r,
  s = 16,
) {
  return shape(p, new T.CylinderGeometry(top, r, h, s), c, x, y, z)
}
export function rod(p: Parent, c: Paint, from: number[], to: number[], r: number, end = r) {
  const a = new T.Vector3(...from),
    b = new T.Vector3(...to),
    mid = a.clone().lerp(b, 0.5)
  const obj = cyl(p, c, mid.x, mid.y, mid.z, r, a.distanceTo(b), end, 8)
  obj.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.sub(a).normalize())
  return obj
}
export function ring(
  p: Parent,
  c: Paint,
  x: number,
  y: number,
  z: number,
  r: number,
  width: number,
) {
  return shape(p, new T.TorusGeometry(r, width, 8, 40), c, x, y, z)
}
export function shadow(p: Parent, x: number, z: number, w: number, d: number, y = 0.012) {
  const m = shape(
    p,
    new T.PlaneGeometry(w, d),
    new T.ShaderMaterial({
      vertexShader:
        'varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 v;void main(){gl_FragColor=vec4(.055,.085,.12,.48*pow(max(0.,1.-2.*length(v-.5)),1.8));}',
      transparent: true,
      depthWrite: false,
    }),
    x,
    y,
    z,
  )
  m.rotation.x = -Math.PI / 2
  m.castShadow = false
}
// Bake the static scenery into one vertex-coloured draw call.
export function bake(root: T.Group) {
  root.updateWorldMatrix(true, true)
  const inv = root.matrixWorld.clone().invert(),
    parts: T.BufferGeometry[] = [],
    used: T.Mesh[] = []
  root.traverse((o) => {
    if (!(o instanceof T.Mesh) || !o.material.isMeshStandardMaterial) return
    const src = o.geometry as T.BufferGeometry
    const g = src.index ? src.toNonIndexed() : src
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, o.matrixWorld))
    g.deleteAttribute('uv')
    const data = new Float32Array(g.attributes.position.count * 3)
    for (let i = 0; i < data.length; i += 3) o.material.color.toArray(data, i)
    g.setAttribute('color', new T.BufferAttribute(data, 3))
    parts.push(g)
    used.push(o)
  })
  if (!parts.length) return
  const geo = mergeGeometries(parts)
  used.forEach((m) => {
    m.removeFromParent()
    m.geometry.dispose()
  })
  parts.forEach((g) => g.dispose())
  shape(root, geo, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), 0, 0, 0)
}
export function dispose(root: Parent) {
  root.traverse((o) => {
    if (o instanceof T.Mesh) {
      o.geometry.dispose()
      o.material.map?.dispose()
      o.material.dispose()
    }
  })
  root.removeFromParent()
}
