import * as T from 'three'
import { createStage } from './career'
import { dispose } from './kit'
import { islands } from '../content/journey'

export function setup(
  canvas: HTMLCanvasElement,
  initial: number,
  onReady: (index: number) => void,
) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
  const gl = renderer.getContext()
  const debug = gl.getExtension('WEBGL_debug_renderer_info')
  const software =
    debug && /SwiftShader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-4.79, 4.79, 4.32, -4.32, 0.1, 65)
  camera.position.set(0, 10.35, 22)
  camera.lookAt(0, 1.26, 0)
  const sun = new T.DirectionalLight('#ffede4', 2.13)
  sun.position.set(-4, 9, 6)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.normalBias = 0.017
  sun.shadow.bias = -0.00032
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 24 })
  renderer.shadowMap.enabled = !software
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const rim = new T.DirectionalLight('#8ccfff', 3.2)
  rim.position.set(4, 6, -5)
  scene.add(sun, rim, new T.HemisphereLight('#fff4fc', '#c8b1fc', 1.76))
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const stages = new Map<number, ReturnType<typeof createStage>>()
  function prepare(index: number) {
    if (!stages.has(index)) {
      const stage = createStage(index)
      stages.set(index, stage)
      stage.root.visible = false
      scene.add(stage.root)
    }
    return stages.get(index)!
  }
  const count = islands.length
  let current = initial,
    desired = initial,
    answered = false,
    yaw = 0,
    target = 0
  let lastX = 0,
    drag = false,
    dirty = true,
    last = -100,
    raf = 0,
    ready = false
  let resumeAt = 0,
    startedAt = 0
  let idle = 0
  // Build one small scene per idle period. Keep all model buffers and a single context on navigation.
  function preload() {
    if (stages.size === count) return
    idle = requestIdleCallback(
      (deadline) => {
        if (current === desired && (deadline.timeRemaining() > 8 || deadline.didTimeout)) {
          for (let i = 1; i < count; i++) {
            const index = (current + i) % count
            if (!stages.has(index)) {
              prepare(index)
              break
            }
          }
        }
        preload()
      },
      { timeout: 500 },
    )
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    renderer.setPixelRatio(
      Math.min(
        software ? 1 : devicePixelRatio,
        (software && !reduce.matches ? 660 : 1400) / Math.max(1, w),
      ),
    )
    renderer.setSize(w, h, false)
    dirty = true
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  canvas.onpointerdown = (e) => {
    if (current !== desired) return
    drag = true
    lastX = e.clientX
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (!drag || current !== desired) return
    target += ((e.clientX - lastX) * 6) / canvas.clientWidth
    lastX = e.clientX
  }
  canvas.onlostpointercapture = () => {
    drag = false
  }
  const angle = [-0.32, 0.39, -0.17, -0.21, 0.21, -0.26, -0.2]
  function frame(now: number) {
    raf = requestAnimationFrame(frame)
    if (document.hidden || document.querySelector('dialog[open]')) return
    if (now < resumeAt || (!dirty && now - last < (software ? 48 : 15))) return
    if (current !== desired) {
      const previous = stages.get(current)
      if (previous) previous.root.visible = false
      current = desired
      startedAt = now
      yaw = target = 0
    }
    if (reduce.matches && !dirty && Math.abs(target - yaw) < 0.001) return
    const dt = Math.min(80, now - last)
    dirty = false
    last = now
    if (!ready) startedAt = now
    const t = reduce.matches ? 0 : (now - startedAt) / 1000
    yaw += (target - yaw) * (reduce.matches ? 1 : 1 - Math.exp(-dt / 67))
    const stage = prepare(current)
    stage.root.visible = true
    stage.root.position.y = 0.052 * Math.sin(t * 1.61)
    stage.root.rotation.y = angle[current] + yaw
    stage.update(t, answered)
    renderer.render(scene, camera)
    if (canvas.dataset.stage !== String(current)) {
      canvas.dataset.stage = String(current)
      onReady(current)
    }
    if (!ready) {
      ready = true
      canvas.dataset.ready = 'true'
      if ('requestIdleCallback' in window) preload()
    }
  }
  raf = requestAnimationFrame(frame)
  return {
    show(index: number, solved: boolean) {
      // Crossfade to the incoming model's first pose before resuming live animation.
      if (index !== desired)
        resumeAt = reduce.matches || index === current ? 0 : performance.now() + 285
      desired = index
      answered = solved
      dirty = true
    },
    dispose() {
      cancelAnimationFrame(raf)
      if (idle) cancelIdleCallback(idle)
      observer.disconnect()
      canvas.onpointerdown = canvas.onpointermove = canvas.onlostpointercapture = null
      dispose(scene)
      sun.shadow.dispose()
      renderer.dispose()
    },
  }
}
