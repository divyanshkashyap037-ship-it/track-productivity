import { useState, useRef, useEffect, useCallback } from 'react'

const dotsTheme = { bg: '#ffffff', dots: true, dotColor: '#d1d5db', dotSpacing: 30, dotRadius: 1.5 }

const presetColors = ['#1e1e2e', '#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#ffffff']

export default function Whiteboard({ onBack }) {
  const canvasRef = useRef(null)
  const ctxRef = useRef(null)
  const drawingRef = useRef(false)
  const lastRef = useRef(null)
  const [color, setColor] = useState('#1e1e2e')
  const [size, setSize] = useState(3)

  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    return { x: clientX - rect.left, y: clientY - rect.top }
  }

  const drawBackground = useCallback((ctx, w, h) => {
    ctx.fillStyle = dotsTheme.bg
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = dotsTheme.dotColor
    for (let x = dotsTheme.dotSpacing; x < w; x += dotsTheme.dotSpacing) {
      for (let y = dotsTheme.dotSpacing; y < h; y += dotsTheme.dotSpacing) {
        ctx.beginPath(); ctx.arc(x, y, dotsTheme.dotRadius, 0, Math.PI * 2); ctx.fill()
      }
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const rect = canvas.parentElement.getBoundingClientRect()
    const w = rect.width - 4
    const h = Math.max(window.innerHeight - 200, 500)
    canvas.width = w * 2
    canvas.height = h * 2
    canvas.style.width = w + 'px'
    canvas.style.height = h + 'px'
    const ctx = canvas.getContext('2d')
    ctx.scale(2, 2)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    drawBackground(ctx, w, h)
    ctxRef.current = ctx
  }, [drawBackground])

  const startDraw = (e) => {
    e.preventDefault()
    drawingRef.current = true
    const pos = getPos(e)
    lastRef.current = pos
    const ctx = ctxRef.current
    ctx.beginPath()
    ctx.arc(pos.x, pos.y, size / 2, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.fill()
  }

  const draw = (e) => {
    e.preventDefault()
    if (!drawingRef.current) return
    const pos = getPos(e)
    const ctx = ctxRef.current
    ctx.strokeStyle = color
    ctx.lineWidth = size
    ctx.beginPath()
    ctx.moveTo(lastRef.current.x, lastRef.current.y)
    ctx.lineTo(pos.x, pos.y)
    ctx.stroke()
    lastRef.current = pos
  }

  const stopDraw = () => {
    drawingRef.current = false
    lastRef.current = null
  }

  const clear = () => {
    const ctx = ctxRef.current
    const w = canvasRef.current.width / 2
    const h = canvasRef.current.height / 2
    drawBackground(ctx, w, h)
  }

  return (
    <>
      <div className="feature-header">
        <button className="back-btn" onClick={onBack}><i className="ri-arrow-left-line"></i></button>
        <h2><i className="ri-paint-brush-line"></i> Whiteboard</h2>
      </div>
      <div className="feature-body whiteboard-body">
        <div className="wb-toolbar">
          <div className="wb-tool-group">
            {presetColors.map(c => (
              <button key={c} className={`wb-swatch ${color === c ? 'active' : ''}`} style={{ backgroundColor: c, border: c === '#ffffff' ? '1px solid var(--border)' : 'none' }} onClick={() => setColor(c)} />
            ))}
            <input type="color" className="wb-color-picker" value={color} onChange={e => setColor(e.target.value)} title="Custom color" />
          </div>
          <div className="wb-tool-group">
            <button className={`wb-btn ${size <= 2 ? 'active' : ''}`} onClick={() => setSize(2)} title="Thin"><div className="wb-size-dot" style={{ width: 4, height: 4 }} /></button>
            <button className={`wb-btn ${size > 2 && size <= 6 ? 'active' : ''}`} onClick={() => setSize(4)} title="Medium"><div className="wb-size-dot" style={{ width: 8, height: 8 }} /></button>
            <button className={`wb-btn ${size > 6 ? 'active' : ''}`} onClick={() => setSize(10)} title="Thick"><div className="wb-size-dot" style={{ width: 14, height: 14 }} /></button>
          </div>
          <div className="wb-tool-group">
            <button className="wb-btn" onClick={clear} title="Clear"><i className="ri-delete-bin-line"></i></button>
          </div>
        </div>
        <div className="wb-canvas-wrap">
          <canvas
            ref={canvasRef}
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={stopDraw}
            onMouseLeave={stopDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={stopDraw}
          />
        </div>
      </div>
    </>
  )
}
