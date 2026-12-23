import React, { useEffect, useId, useRef } from 'react'

import type { AudioRecorderPanelProps } from '../AudioRecorder.Main.Panel.types'

// 内库使用-start
import DOMUtil from './../../../../../utils/DOMUtil'
import MathUtil from './../../../../../utils/MathUtil'
// 内库使用-end

const VB_W = 400
const VB_H = 29
const MID = VB_H / 2
const POINTS = 48

type Strand = {
  amp: number
  freq: number
  speed: number
  phase: number
  opacity: number
  width: number
  spread: number
}

const STRANDS: Strand[] = [
  { amp: 1, freq: 1.15, speed: 0.75, phase: 0, opacity: 0.95, width: 1, spread: -4.2 },
  { amp: 0.72, freq: 1.55, speed: -0.5, phase: 2.1, opacity: 0.6, width: 0.85, spread: 0.6 },
  { amp: 0.5, freq: 2.05, speed: 1.05, phase: 4.2, opacity: 0.4, width: 0.75, spread: 4.6 }
]

type Point = [number, number]

function smoothPath(pts: Point[]) {
  const first = pts[0]
  if (!first) return ''

  let d = `M${first[0].toFixed(2)},${first[1].toFixed(2)}`
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    if (!p0 || !p1 || !p2 || !p3) continue

    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += `C${c1x.toFixed(2)},${c1y.toFixed(2)} ${c2x.toFixed(2)},${c2y.toFixed(2)} ${p2[0].toFixed(
      2
    )},${p2[1].toFixed(2)}`
  }
  return d
}

type WaveProps = {
  // Value & Display Value
  level?: number
  // Status
  status?: AudioRecorderPanelProps['status']
}

export default function Wave({ level = 0, status = 'idle' }: WaveProps) {
  const rawId = useId().replace(/:/g, '')
  const strokeId = `${rawId}-stroke`
  const glowId = `${rawId}-glow`
  const lineRefs = useRef<(SVGPathElement | null)[]>([])
  const glowRefs = useRef<(SVGPathElement | null)[]>([])
  const inputRef = useRef({ status, level })
  inputRef.current = {
    status,
    level: MathUtil.clamp(level, 0, 1)
  }

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let last = performance.now()
    let t = 0
    let energy = 0.4
    let speed = 1

    const frame = (now: number) => {
      const dt = MathUtil.clamp((now - last) / 1000, 0, 0.05)
      last = now
      const { status: currentStatus, level: currentLevel } = inputRef.current
      const recording = currentStatus === 'recording'

      // 音量峰值缓进缓出，非录音态收到一条细线，避免振幅跳变
      const targetEnergy = recording ? 0.32 + currentLevel * 0.68 : 0.12
      const energyEase = targetEnergy > energy ? 0.045 : 0.025
      energy += (targetEnergy - energy) * energyEase
      const targetSpeed = (recording ? 1 : 0.18) * (reduced ? 0.3 : 1)
      speed += (targetSpeed - speed) * 0.04
      t += dt * speed

      const breath = 0.88 + 0.12 * Math.sin(t * 0.55)
      const raw = 0.5 - 0.5 * Math.cos(t * 0.52) * 0.65 - 0.5 * Math.cos(t * 0.31 + 1.3) * 0.35
      const k = MathUtil.clamp((raw - 0.42) / 0.5, 0, 1)
      const sep = k * k * (3 - 2 * k)
      const ampPx = (2.2 + energy * 8.5) * breath * (1 - 0.4 * sep)

      STRANDS.forEach((strand, index) => {
        const pts: Point[] = []
        for (let i = 0; i <= POINTS; i += 1) {
          const u = i / POINTS
          const env = 0.3 + 0.7 * Math.sin(Math.PI * u)
          const wave =
            Math.sin(2 * Math.PI * strand.freq * u + t * strand.speed * 2 + strand.phase) * 0.68 +
            Math.sin(
              2 * Math.PI * strand.freq * 0.52 * u - t * strand.speed * 1.3 + strand.phase * 1.7
            ) *
              0.32
          const offset = strand.spread * sep * Math.pow(Math.sin(Math.PI * u), 0.8)
          pts.push([u * VB_W, MID + offset + wave * env * strand.amp * ampPx])
        }
        const d = smoothPath(pts)
        lineRefs.current[index]?.setAttribute('d', d)
        glowRefs.current[index]?.setAttribute('d', d)
      })
      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      className={DOMUtil.classNames(
        'lyrixi-audiorecorder-panel-transcript-wave',
        status === 'recording' ? '' : 'lyrixi-audiorecorder-panel-transcript-wave-paused'
      )}
      aria-hidden
    >
      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="none"
        className="lyrixi-audiorecorder-panel-transcript-wave-svg"
      >
        <defs>
          <linearGradient
            id={strokeId}
            x1="0"
            y1="0"
            x2={VB_W}
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFB488" />
            <stop offset="0.48" stopColor="#F4CBE8" />
            <stop offset="1" stopColor="#709DFF" />
          </linearGradient>
          <filter id={glowId} x="-5%" y="-100%" width="110%" height="300%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
        </defs>
        <g filter={`url(#${glowId})`} opacity="0.3">
          {STRANDS.map((strand, index) => (
            <path
              key={index}
              ref={(el) => {
                glowRefs.current[index] = el
              }}
              fill="none"
              stroke={`url(#${strokeId})`}
              strokeWidth={3}
              strokeOpacity={strand.opacity}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
        {STRANDS.map((strand, index) => (
          <path
            key={index}
            ref={(el) => {
              lineRefs.current[index] = el
            }}
            fill="none"
            stroke={`url(#${strokeId})`}
            strokeWidth={strand.width}
            strokeOpacity={strand.opacity}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  )
}
