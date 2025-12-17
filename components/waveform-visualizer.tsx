"use client"

import { useEffect, useRef } from "react"

interface WaveformVisualizerProps {
  isActive: boolean
}

export function WaveformVisualizer({ isActive }: WaveformVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)

  useEffect(() => {
    if (!isActive || !canvasRef.current) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      return
    }

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Initialize audio context for visualization
    const initAudio = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        audioContextRef.current = new AudioContext()
        analyserRef.current = audioContextRef.current.createAnalyser()
        analyserRef.current.fftSize = 256

        const source = audioContextRef.current.createMediaStreamSource(stream)
        source.connect(analyserRef.current)

        const bufferLength = analyserRef.current.frequencyBinCount
        const dataArray = new Uint8Array(bufferLength)

        const draw = () => {
          if (!isActive || !analyserRef.current || !ctx || !canvas) return

          animationRef.current = requestAnimationFrame(draw)

          analyserRef.current.getByteFrequencyData(dataArray)

          const rect = canvas.getBoundingClientRect()
          ctx.fillStyle = "rgb(249, 250, 251)"
          ctx.fillRect(0, 0, rect.width, rect.height)

          const barWidth = rect.width / bufferLength
          let x = 0

          for (let i = 0; i < bufferLength; i++) {
            const barHeight = (dataArray[i] / 255) * rect.height * 0.8

            // Use primary blue color for active bars
            const hue = 210
            const saturation = 80
            const lightness = 50 + (dataArray[i] / 255) * 20
            ctx.fillStyle = `hsl(${hue}, ${saturation}%, ${lightness}%)`

            ctx.fillRect(x, rect.height - barHeight, barWidth - 1, barHeight)
            x += barWidth
          }
        }

        draw()
      } catch (err) {
        console.error("[v0] Failed to initialize audio visualization:", err)
      }
    }

    initAudio()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [isActive])

  return <canvas ref={canvasRef} className="h-full w-full rounded-lg" style={{ width: "100%", height: "100%" }} />
}
