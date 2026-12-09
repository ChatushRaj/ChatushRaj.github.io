import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { oaConfusion, projects } from '../data/profile'
import { heat } from '../components/ConfusionMatrix'
import type { PropId } from './characterConfig'

/* ── Canvas textures: drawn once, no image downloads ───────────────── */

function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement('canvas')
  cv.width = w
  cv.height = h
  const c = cv.getContext('2d')!
  draw(c)
  const t = new THREE.CanvasTexture(cv)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

const BG = '#0d0f13'
const AMBER = '#f2b66d'
const MUTED = '#7b7e86'

function codeTex() {
  return canvasTexture(512, 320, (c) => {
    c.fillStyle = BG
    c.fillRect(0, 0, 512, 320)
    const cols = ['#c586c0', '#9cdcfe', AMBER, '#6a9955', '#d7ba7d', '#9cdcfe']
    c.font = '15px monospace'
    const lines = [
      'class MSCCM(nn.Module):',
      '  def forward(self, x):',
      '    a = self.conv1(x)',
      '    b = self.conv3(x)',
      '    c = self.conv5(x)',
      '    s = self.spatial_attn(a+b+c)',
      '    ch = self.channel_attn(s)',
      '    return self.fuse(ch)',
      '',
      'model = effnetv2_s(head=MSCCM())',
      'loss = focal_loss(logits, y)',
    ]
    lines.forEach((l, i) => {
      c.fillStyle = MUTED
      c.fillText(String(i + 1).padStart(2, ' '), 14, 36 + i * 25)
      c.fillStyle = cols[i % cols.length]
      c.fillText(l, 50, 36 + i * 25)
    })
  })
}

function chartTex() {
  return canvasTexture(512, 320, (c) => {
    c.fillStyle = BG
    c.fillRect(0, 0, 512, 320)
    c.strokeStyle = '#22262e'
    for (let i = 0; i < 6; i++) {
      c.beginPath()
      c.moveTo(40, 40 + i * 45)
      c.lineTo(490, 40 + i * 45)
      c.stroke()
    }
    const curve = (k: number, color: string, noise: number) => {
      c.strokeStyle = color
      c.lineWidth = 3
      c.beginPath()
      for (let x = 0; x <= 450; x += 6) {
        const y = 60 + 200 * Math.exp(-x / k) + Math.sin(x * 0.3) * noise
        x === 0 ? c.moveTo(40 + x, 300 - y) : c.lineTo(40 + x, 300 - y)
      }
      c.stroke()
    }
    curve(90, AMBER, 3)
    curve(130, '#8a2a52', 5)
    c.fillStyle = MUTED
    c.font = '14px monospace'
    c.fillText('train / val loss', 44, 28)
  })
}

function matrixTex() {
  const { matrix } = oaConfusion
  const max = Math.max(...matrix.flat())
  return canvasTexture(512, 512, (c) => {
    c.fillStyle = BG
    c.fillRect(0, 0, 512, 512)
    const s = 88,
      o = 36
    matrix.forEach((row, i) =>
      row.forEach((v, j) => {
        c.fillStyle = heat(v / max)
        c.fillRect(o + j * s + 2, o + i * s + 2, s - 4, s - 4)
        c.fillStyle = v / max > 0.55 ? '#0a0b0d' : '#cfcac0'
        c.font = '18px monospace'
        c.textAlign = 'center'
        c.fillText(String(v), o + j * s + s / 2, o + i * s + s / 2 + 6)
      }),
    )
  })
}

function cardTex(title: string, kicker: string, metric?: string) {
  return canvasTexture(512, 320, (c) => {
    const g = c.createLinearGradient(0, 0, 512, 320)
    g.addColorStop(0, '#171a21')
    g.addColorStop(1, '#0d0f13')
    c.fillStyle = g
    c.fillRect(0, 0, 512, 320)
    c.strokeStyle = 'rgba(255,255,255,.12)'
    c.lineWidth = 2
    c.strokeRect(1, 1, 510, 318)
    c.fillStyle = MUTED
    c.font = '16px monospace'
    c.fillText(kicker.toUpperCase(), 28, 44)
    c.fillStyle = '#ebe7df'
    c.font = '34px Georgia, serif'
    wrap(c, title, 28, 110, 456, 40)
    if (metric) {
      c.fillStyle = AMBER
      c.font = '44px Georgia, serif'
      c.fillText(metric, 28, 286)
    }
  })
}

function wrap(c: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  let line = ''
  for (const w of text.split(' ')) {
    const t = line ? `${line} ${w}` : w
    if (c.measureText(t).width > max && line) {
      c.fillText(line, x, y)
      line = w
      y += lh
    } else line = t
  }
  c.fillText(line, x, y)
}

/* ── Shared materials ─────────────────────────────────────────────── */

function useMaterials() {
  return useMemo(
    () => ({
      wood: new THREE.MeshStandardMaterial({ color: '#2a2420', roughness: 0.7 }),
      metal: new THREE.MeshStandardMaterial({ color: '#2b2f37', roughness: 0.4, metalness: 0.6 }),
      dark: new THREE.MeshStandardMaterial({ color: '#15171c', roughness: 0.6 }),
      cream: new THREE.MeshStandardMaterial({ color: '#e9e2d4', roughness: 0.5 }),
      amber: new THREE.MeshStandardMaterial({ color: AMBER, roughness: 0.4, emissive: AMBER, emissiveIntensity: 0.25 }),
    }),
    [],
  )
}

/** Scales a prop in and out smoothly when its scene becomes active. */
function Appear({ on, children, delay = 0 }: { on: boolean; children: ReactNode; delay?: number }) {
  const ref = useRef<THREE.Group>(null)
  const since = useRef(0)
  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    since.current = on ? since.current + dt : 0
    const target = on && since.current > delay ? 1 : 0
    const s = THREE.MathUtils.damp(g.scale.x, target, 7, dt)
    g.scale.setScalar(Math.max(s, 0.0001))
    g.visible = s > 0.01
  })
  return (
    <group ref={ref} scale={0.0001} visible={false}>
      {children}
    </group>
  )
}

/* ── The props ────────────────────────────────────────────────────── */

export default function Props({ active }: { active: PropId[] }) {
  const m = useMaterials()
  const tex = useMemo(() => {
    const live = projects.filter((p) => !p.pending).slice(0, 4)
    return {
      code: codeTex(),
      chart: chartTex(),
      matrix: matrixTex(),
      cards: live.map((p) => cardTex(p.title, p.kicker.split('·')[0].trim(), p.metrics[0]?.value)),
    }
  }, [])
  const on = (id: PropId) => active.includes(id)
  const cardsRef = useRef<THREE.Group>(null)
  const badgeRef = useRef<THREE.Group>(null)
  const pathRef = useRef<THREE.Mesh>(null)

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    if (cardsRef.current) cardsRef.current.rotation.y += dt * 0.15
    if (badgeRef.current) badgeRef.current.rotation.y = t * 0.4
    if (pathRef.current) (pathRef.current.material as THREE.MeshBasicMaterial).map!.offset.y = -t * 0.35
  })

  const pathTex = useMemo(() => {
    const t = canvasTexture(64, 64, (c) => {
      c.fillStyle = '#0d0f13'
      c.fillRect(0, 0, 64, 64)
      c.fillStyle = AMBER
      c.fillRect(30, 6, 4, 24)
    })
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(1, 8)
    return t
  }, [])

  return (
    <group>
      {/* Plinth: soft ring under the character */}
      <Appear on={on('plinth')}>
        <mesh rotation-x={-Math.PI / 2} position-y={0.005}>
          <ringGeometry args={[0.55, 0.58, 64]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.6} />
        </mesh>
      </Appear>

      {/* Desk + chair */}
      <Appear on={on('desk')}>
        <group position={[0, 0, 0]}>
          <mesh material={m.wood} position={[0, 0.74, 0.62]} castShadow receiveShadow>
            <boxGeometry args={[1.5, 0.05, 0.7]} />
          </mesh>
          {[-0.68, 0.68].map((x) => (
            <mesh key={x} material={m.metal} position={[x, 0.37, 0.62]}>
              <boxGeometry args={[0.04, 0.74, 0.6]} />
            </mesh>
          ))}
          <mesh material={m.dark} position={[0, 0.45, -0.05]} castShadow>
            <boxGeometry args={[0.5, 0.06, 0.5]} />
          </mesh>
          <mesh material={m.metal} position={[0, 0.22, -0.05]}>
            <cylinderGeometry args={[0.03, 0.03, 0.44, 12]} />
          </mesh>
        </group>
      </Appear>

      {/* Laptop on the desk, screen facing the character */}
      <Appear on={on('laptop')} delay={0.15}>
        <group position={[0.05, 0.77, 0.6]} rotation-y={Math.PI}>
          <mesh material={m.metal}>
            <boxGeometry args={[0.42, 0.015, 0.28]} />
          </mesh>
          <group position={[0, 0.0, 0.14]} rotation-x={-1.85}>
            <mesh material={m.metal} position={[0, 0, 0.14]}>
              <boxGeometry args={[0.42, 0.012, 0.28]} />
            </mesh>
            <mesh position={[0, -0.008, 0.14]} rotation-x={Math.PI / 2}>
              <planeGeometry args={[0.39, 0.25]} />
              <meshBasicMaterial map={tex.code} toneMapped={false} />
            </mesh>
          </group>
        </group>
      </Appear>

      {/* Coffee cup */}
      <Appear on={on('coffee')} delay={0.25}>
        <group position={[-0.45, 0.77, 0.5]}>
          <mesh material={m.cream}>
            <cylinderGeometry args={[0.045, 0.038, 0.1, 20]} />
          </mesh>
          <mesh material={m.cream} position={[0.055, 0.01, 0]} rotation-z={Math.PI / 2}>
            <torusGeometry args={[0.025, 0.008, 8, 16, Math.PI]} />
          </mesh>
        </group>
      </Appear>

      {/* Books + graduation cap */}
      <Appear on={on('books')} delay={0.15}>
        <group position={[0.45, 0.77, 0.55]}>
          {['#5b2b3c', '#2b3b5b', '#3b4b2b', '#5b4a2b'].map((c, i) => (
            <mesh key={c} position={[0, 0.025 + i * 0.05, 0]} rotation-y={i * 0.25}>
              <boxGeometry args={[0.26, 0.045, 0.19]} />
              <meshStandardMaterial color={c} roughness={0.8} />
            </mesh>
          ))}
        </group>
        <group position={[-0.25, 0.78, 0.6]} rotation-y={0.4}>
          <mesh material={m.cream}>
            <boxGeometry args={[0.36, 0.02, 0.26]} />
          </mesh>
          <mesh material={m.cream} position={[0.5, 0, 0]} rotation-y={0.3}>
            <boxGeometry args={[0.26, 0.02, 0.2]} />
          </mesh>
        </group>
      </Appear>
      <Appear on={on('gradcap')} delay={0.35}>
        <group position={[-0.4, 0.84, 0.45]} rotation={[0, 0.6, 0.12]}>
          <mesh material={m.dark}>
            <boxGeometry args={[0.3, 0.015, 0.3]} />
          </mesh>
          <mesh material={m.dark} position-y={-0.05}>
            <cylinderGeometry args={[0.1, 0.11, 0.09, 20]} />
          </mesh>
          <mesh material={m.amber} position={[0.12, -0.04, 0.12]}>
            <boxGeometry args={[0.01, 0.09, 0.01]} />
          </mesh>
        </group>
      </Appear>

      {/* Three monitors in an arc behind the character */}
      <Appear on={on('monitors')}>
        {[
          { x: -1.05, ry: 0.45, map: tex.code },
          { x: 0, ry: 0, map: tex.matrix },
          { x: 1.05, ry: -0.45, map: tex.chart },
        ].map((s, i) => (
          <group key={i} position={[s.x, 1.35, -1.05 + Math.abs(s.x) * 0.35]} rotation-y={s.ry}>
            <mesh material={m.metal}>
              <boxGeometry args={[0.96, 0.62, 0.03]} />
            </mesh>
            <mesh position-z={0.017}>
              <planeGeometry args={[0.9, 0.56]} />
              <meshBasicMaterial map={s.map} toneMapped={false} />
            </mesh>
            <mesh material={m.metal} position={[0, -0.55, -0.02]}>
              <boxGeometry args={[0.04, 0.5, 0.04]} />
            </mesh>
          </group>
        ))}
      </Appear>

      {/* Floating project cards orbiting */}
      <Appear on={on('cards')}>
        <group ref={cardsRef} position-y={1.15}>
          {tex.cards.map((map, i) => {
            const a = (i / tex.cards.length) * Math.PI * 2
            return (
              <group key={i} position={[Math.sin(a) * 1.25, Math.sin(i * 1.7) * 0.25, Math.cos(a) * 1.25]} rotation-y={a}>
                <mesh>
                  <planeGeometry args={[0.72, 0.45]} />
                  <meshBasicMaterial map={map} toneMapped={false} side={THREE.DoubleSide} transparent opacity={0.95} />
                </mesh>
              </group>
            )
          })}
        </group>
      </Appear>

      {/* Research board: confusion matrix + loss curves */}
      <Appear on={on('board')}>
        <group position={[-0.85, 1.25, -0.6]} rotation-y={0.55}>
          <mesh material={m.metal}>
            <boxGeometry args={[1.4, 1.0, 0.03]} />
          </mesh>
          <mesh position={[-0.33, 0, 0.017]}>
            <planeGeometry args={[0.62, 0.62]} />
            <meshBasicMaterial map={tex.matrix} toneMapped={false} />
          </mesh>
          <mesh position={[0.36, 0.13, 0.017]}>
            <planeGeometry args={[0.6, 0.38]} />
            <meshBasicMaterial map={tex.chart} toneMapped={false} />
          </mesh>
          <mesh position={[0.36, -0.28, 0.017]}>
            <planeGeometry args={[0.6, 0.02]} />
            <meshBasicMaterial color={AMBER} />
          </mesh>
        </group>
      </Appear>

      {/* Moving path for the experience "journey" */}
      <Appear on={on('path')}>
        <mesh ref={pathRef} rotation={[-Math.PI / 2, 0, 0.9]} position-y={0.004}>
          <planeGeometry args={[0.5, 6]} />
          <meshBasicMaterial map={pathTex} transparent opacity={0.55} />
        </mesh>
      </Appear>

      {/* Badges orbiting for certificates and achievements */}
      <Appear on={on('badges')}>
        <group ref={badgeRef} position-y={1.0}>
          {Array.from({ length: 7 }, (_, i) => {
            const a = (i / 7) * Math.PI * 2
            return (
              <mesh key={i} material={i % 2 ? m.amber : m.cream} position={[Math.sin(a) * 0.95, Math.sin(i * 2.1) * 0.35 + 0.2, Math.cos(a) * 0.95]} rotation={[Math.PI / 2, a, 0, 'YXZ']}>
                <cylinderGeometry args={[0.08, 0.08, 0.015, 24]} />
              </mesh>
            )
          })}
        </group>
      </Appear>
    </group>
  )
}
