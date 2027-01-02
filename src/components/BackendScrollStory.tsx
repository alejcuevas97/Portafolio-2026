import { useEffect } from 'react'
import './BackendScrollStory.css'

type Stage = 'slow' | 'index'
type CanvasSize = { width: number; height: number }

const clamp = (value: number) => Math.max(0, Math.min(1, value))

function drawScene(canvas: HTMLCanvasElement, size: CanvasSize, stage: Stage, progress: number, time: number) {
  const { width: canvasWidth, height: canvasHeight } = size
  if (!canvasWidth || !canvasHeight) return

  const ratio = Math.min(window.devicePixelRatio || 1, 1.25)
  const width = Math.round(canvasWidth * ratio)
  const height = Math.round(canvasHeight * ratio)
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width
    canvas.height = height
  }

  const context = canvas.getContext('2d')
  if (!context) return
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  context.clearRect(0, 0, canvasWidth, canvasHeight)

  const mobile = canvasWidth < 640
  const lanes = mobile ? 7 : 13
  const middle = canvasWidth * 0.56

  for (let lane = 0; lane < lanes; lane += 1) {
    const y = canvasHeight * (0.24 + (lane / Math.max(1, lanes - 1)) * 0.56)
    context.beginPath()

    if (stage === 'slow') {
      const queueStart = canvasWidth * (0.38 + progress * 0.08)
      const queueEnd = canvasWidth * (0.53 + progress * 0.13)
      context.moveTo(0, y)
      context.lineTo(queueStart, y)
      context.strokeStyle = 'rgba(217, 217, 217, 0.12)'
      context.lineWidth = 1
      context.stroke()

      for (let item = 0; item < 4; item += 1) {
        const x = queueStart + ((item * 13 + lane * 5) % Math.max(16, queueEnd - queueStart))
        const pulse = 0.55 + Math.sin(time * 0.003 + lane + item) * 0.12
        context.fillStyle = `rgba(217, 217, 217, ${pulse * 0.52})`
        context.fillRect(x, y - 1.5, 3, 3)
      }
    } else {
      const offset = ((time * 0.045 + lane * 37) % Math.max(1, canvasWidth * 0.72))
      const bend = y + (lane % 2 === 0 ? -1 : 1) * canvasHeight * (0.035 + progress * 0.04)
      context.moveTo(0, y)
      context.lineTo(middle, y)
      context.lineTo(canvasWidth, bend)
      context.strokeStyle = 'rgba(217, 217, 217, 0.14)'
      context.lineWidth = 1
      context.stroke()

      context.beginPath()
      context.arc(offset, y, 2, 0, Math.PI * 2)
      context.fillStyle = 'rgba(217, 217, 217, 0.58)'
      context.fill()
    }
  }

  if (stage === 'index') {
    context.fillStyle = 'rgba(217, 217, 217, 0.26)'
    context.fillRect(middle - 1, canvasHeight * 0.19, 2, canvasHeight * 0.62)
  }
}

function BackendScrollStory() {
  useEffect(() => {
    const home = document.querySelector<HTMLElement>('#home')
    const stack = document.querySelector<HTMLElement>('#engineering')
    const slowCanvas = document.querySelector<HTMLCanvasElement>('[data-story-canvas="slow"]')
    const indexCanvas = document.querySelector<HTMLCanvasElement>('[data-story-canvas="index"]')
    if (!home || !stack || !slowCanvas || !indexCanvas) {
      throw new Error('Backend scroll story requires the hero, Stack section, and both scene canvases.')
    }
    const canvases = new Map<Stage, HTMLCanvasElement>([
      ['slow', slowCanvas],
      ['index', indexCanvas],
    ])

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const visible = new Set<Stage>()
    let currentStage: Stage = 'slow'
    let currentProgress = 0
    const canvasSizes = new Map<HTMLCanvasElement, CanvasSize>()
    let homeTop = 0
    let homeHeight = 0
    let stackTop = 0
    let stackHeight = 0
    let frameId = 0
    let scrollFrameId = 0
    let lastDraw = 0
    let animationSkipped = false

    const drawCurrentScene = (time: number) => {
      const canvas = canvases.get(currentStage)!
      const size = canvasSizes.get(canvas)
      if (size) drawScene(canvas, size, currentStage, currentProgress, time)
    }

    const updateFromScroll = () => {
      scrollFrameId = 0
      const viewport = window.innerHeight
      const stackViewportTop = stackTop - window.scrollY
      const nextStage: Stage = stackViewportTop <= viewport * 0.68 ? 'index' : 'slow'
      const nextProgress = nextStage === 'slow'
        ? clamp((window.scrollY - homeTop) / Math.max(1, homeHeight * 0.7))
        : clamp((viewport * 0.68 - stackViewportTop) / Math.max(1, stackHeight * 0.68))

      currentStage = nextStage
      currentProgress = nextProgress
      drawCurrentScene(0)
    }

    const scheduleScrollUpdate = () => {
      if (scrollFrameId) return
      scrollFrameId = window.requestAnimationFrame(updateFromScroll)
    }

    const refreshSectionBounds = () => {
      const scrollY = window.scrollY
      const homeBounds = home.getBoundingClientRect()
      const stackBounds = stack.getBoundingClientRect()
      homeTop = homeBounds.top + scrollY
      homeHeight = homeBounds.height
      stackTop = stackBounds.top + scrollY
      stackHeight = stackBounds.height
    }

    const animate = (now: number) => {
      frameId = 0
      if (document.hidden || reducedMotion.matches || animationSkipped || !visible.has(currentStage)) return
      if (now - lastDraw >= 40) {
        lastDraw = now
        drawCurrentScene(now)
      }
      frameId = window.requestAnimationFrame(animate)
    }

    const startAnimation = () => {
      if (!document.hidden && !reducedMotion.matches && !animationSkipped && visible.has(currentStage) && !frameId) {
        frameId = window.requestAnimationFrame(animate)
      }
    }

    const skipAnimation = () => {
      animationSkipped = true
      document.documentElement.classList.add('backend-story-skipped')
      if (frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const targetStage = entry.target.id === 'engineering' ? 'index' : 'slow'
        if (entry.isIntersecting) visible.add(targetStage)
        else visible.delete(targetStage)
      })
      if (visible.has(currentStage)) {
        drawCurrentScene(0)
        startAnimation()
      } else if (frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    }, { threshold: 0.01 })

    const canvasObserver = new ResizeObserver(entries => {
      entries.forEach(entry => {
        canvasSizes.set(entry.target as HTMLCanvasElement, {
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        })
      })
      drawCurrentScene(0)
    })
    canvases.forEach(canvas => canvasObserver.observe(canvas))

    const sectionObserver = new ResizeObserver(() => {
      refreshSectionBounds()
      scheduleScrollUpdate()
    })
    document.querySelectorAll('main section').forEach(section => sectionObserver.observe(section))
    const onResize = () => {
      refreshSectionBounds()
      scheduleScrollUpdate()
    }
    window.addEventListener('resize', onResize)

    observer.observe(home)
    observer.observe(stack)
    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true })
    window.addEventListener('resize', scheduleScrollUpdate)

    const onVisibilityChange = () => {
      if (document.hidden && frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      } else {
        scheduleScrollUpdate()
        startAnimation()
      }
    }
    const onMotionChange = () => {
      if (reducedMotion.matches && frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      } else {
        startAnimation()
      }
      scheduleScrollUpdate()
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    reducedMotion.addEventListener('change', onMotionChange)
    window.addEventListener('backend-story-skip', skipAnimation)
    refreshSectionBounds()
    updateFromScroll()

    return () => {
      observer.disconnect()
      canvasObserver.disconnect()
      sectionObserver.disconnect()
      window.removeEventListener('scroll', scheduleScrollUpdate)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      reducedMotion.removeEventListener('change', onMotionChange)
      window.removeEventListener('backend-story-skip', skipAnimation)
      document.documentElement.classList.remove('backend-story-skipped')
      if (frameId) window.cancelAnimationFrame(frameId)
      if (scrollFrameId) window.cancelAnimationFrame(scrollFrameId)
    }
  }, [])

  return null
}

export default BackendScrollStory
