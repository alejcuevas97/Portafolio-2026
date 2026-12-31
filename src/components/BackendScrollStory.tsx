import { useEffect } from 'react'
import './BackendScrollStory.css'

type Stage = 'slow' | 'index'

const clamp = (value: number) => Math.max(0, Math.min(1, value))

function drawScene(canvas: HTMLCanvasElement, stage: Stage, progress: number, time: number) {
  const bounds = canvas.getBoundingClientRect()
  if (!bounds.width || !bounds.height) return

  const ratio = Math.min(window.devicePixelRatio || 1, 1.25)
  const width = Math.round(bounds.width * ratio)
  const height = Math.round(bounds.height * ratio)
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width
    canvas.height = height
  }

  const context = canvas.getContext('2d')
  if (!context) return
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  context.clearRect(0, 0, bounds.width, bounds.height)

  const mobile = bounds.width < 640
  const lanes = mobile ? 7 : 13
  const middle = bounds.width * 0.56

  for (let lane = 0; lane < lanes; lane += 1) {
    const y = bounds.height * (0.24 + (lane / Math.max(1, lanes - 1)) * 0.56)
    context.beginPath()

    if (stage === 'slow') {
      const queueStart = bounds.width * (0.38 + progress * 0.08)
      const queueEnd = bounds.width * (0.53 + progress * 0.13)
      context.moveTo(0, y)
      context.lineTo(queueStart, y)
      context.strokeStyle = 'rgba(226, 105, 99, 0.17)'
      context.lineWidth = 1
      context.stroke()

      for (let item = 0; item < 4; item += 1) {
        const x = queueStart + ((item * 13 + lane * 5) % Math.max(16, queueEnd - queueStart))
        const pulse = 0.55 + Math.sin(time * 0.003 + lane + item) * 0.12
        context.fillStyle = `rgba(238, 119, 111, ${pulse})`
        context.fillRect(x, y - 1.5, 3, 3)
      }
    } else {
      const offset = ((time * 0.045 + lane * 37) % Math.max(1, bounds.width * 0.72))
      const bend = y + (lane % 2 === 0 ? -1 : 1) * bounds.height * (0.035 + progress * 0.04)
      context.moveTo(0, y)
      context.lineTo(middle, y)
      context.lineTo(bounds.width, bend)
      context.strokeStyle = 'rgba(135, 169, 219, 0.16)'
      context.lineWidth = 1
      context.stroke()

      context.beginPath()
      context.arc(offset, y, 2, 0, Math.PI * 2)
      context.fillStyle = 'rgba(163, 190, 232, 0.72)'
      context.fill()
    }
  }

  if (stage === 'index') {
    context.fillStyle = 'rgba(142, 176, 226, 0.35)'
    context.fillRect(middle - 1, bounds.height * 0.19, 2, bounds.height * 0.62)
  }
}

function BackendScrollStory() {
  useEffect(() => {
    const home = document.querySelector<HTMLElement>('#home')
    const stack = document.querySelector<HTMLElement>('#stack')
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
    let frameId = 0
    let scrollFrameId = 0
    let lastDraw = 0
    let animationSkipped = false

    const updateFromScroll = () => {
      scrollFrameId = 0
      const viewport = window.innerHeight
      const stackTop = stack.getBoundingClientRect().top
      const nextStage: Stage = stackTop <= viewport * 0.68 ? 'index' : 'slow'
      const heroBounds = home.getBoundingClientRect()
      const nextProgress = nextStage === 'slow'
        ? clamp((heroBounds.height - heroBounds.bottom) / Math.max(1, heroBounds.height * 0.7))
        : clamp((viewport * 0.68 - stackTop) / Math.max(1, stack.getBoundingClientRect().height * 0.68))

      currentStage = nextStage
      currentProgress = nextProgress
      drawScene(canvases.get(currentStage)!, currentStage, currentProgress, 0)
    }

    const scheduleScrollUpdate = () => {
      if (scrollFrameId) return
      scrollFrameId = window.requestAnimationFrame(updateFromScroll)
    }

    const animate = (now: number) => {
      frameId = 0
      if (document.hidden || reducedMotion.matches || animationSkipped || !visible.has(currentStage)) return
      if (now - lastDraw >= 40) {
        lastDraw = now
        drawScene(canvases.get(currentStage)!, currentStage, currentProgress, now)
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
        const targetStage = entry.target.id === 'stack' ? 'index' : 'slow'
        if (entry.isIntersecting) visible.add(targetStage)
        else visible.delete(targetStage)
      })
      if (visible.has(currentStage)) {
        drawScene(canvases.get(currentStage)!, currentStage, currentProgress, 0)
        startAnimation()
      } else if (frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    }, { threshold: 0.01 })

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
    updateFromScroll()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleScrollUpdate)
      window.removeEventListener('resize', scheduleScrollUpdate)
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
