import { useState } from 'react'

export default function Calculator({ onBack }) {
  const [display, setDisplay] = useState('0')
  const [prev, setPrev] = useState(null)
  const [op, setOp] = useState(null)
  const [wait, setWait] = useState(false)

  const digit = (n) => {
    if (wait) { setDisplay(String(n)); setWait(false) }
    else setDisplay(d => d === '0' ? String(n) : d + n)
  }

  const decimal = () => {
    if (wait) { setDisplay('0.'); setWait(false); return }
    if (!display.includes('.')) setDisplay(d => d + '.')
  }

  const clear = () => { setDisplay('0'); setPrev(null); setOp(null); setWait(false) }

  const backspace = () => {
    if (wait) { setDisplay('0'); setWait(false); return }
    setDisplay(d => d.length > 1 ? d.slice(0, -1) : '0')
  }

  const calc = (a, b, operator) => {
    switch (operator) {
      case '+': return a + b
      case '-': return a - b
      case '×': return a * b
      case '÷': return b !== 0 ? a / b : 'Error'
      default: return b
    }
  }

  const handleOp = (nextOp) => {
    const n = parseFloat(display)
    if (prev === null) setPrev(n)
    else if (op) {
      const r = calc(prev, n, op)
      setDisplay(String(r))
      setPrev(r)
    }
    setWait(true)
    setOp(nextOp)
  }

  const handleEq = () => {
    const n = parseFloat(display)
    if (op && prev !== null) {
      const r = calc(prev, n, op)
      setDisplay(String(r))
      setPrev(null)
      setOp(null)
      setWait(true)
    }
  }

  const b = (label, cls, fn) => <button className={`calc-btn ${cls}`} onClick={fn}>{label}</button>

  return (
    <>
      <div className="feature-header">
        <button className="back-btn" onClick={onBack}><i className="ri-arrow-left-line"></i></button>
        <h2><i className="ri-calculator-line"></i> Calculator</h2>
      </div>
      <div className="feature-body">
        <div className="calculator">
          <div className="calc-display">{display}</div>
          <div className="calc-buttons">
            {b('C', 'calc-fn', clear)}
            {b('±', 'calc-fn', () => setDisplay(d => String(-parseFloat(d))))}
            {b('⌫', 'calc-fn', backspace)}
            {b('÷', 'calc-op', () => handleOp('÷'))}
            {b('7', 'calc-num', () => digit(7))}
            {b('8', 'calc-num', () => digit(8))}
            {b('9', 'calc-num', () => digit(9))}
            {b('×', 'calc-op', () => handleOp('×'))}
            {b('4', 'calc-num', () => digit(4))}
            {b('5', 'calc-num', () => digit(5))}
            {b('6', 'calc-num', () => digit(6))}
            {b('-', 'calc-op', () => handleOp('-'))}
            {b('1', 'calc-num', () => digit(1))}
            {b('2', 'calc-num', () => digit(2))}
            {b('3', 'calc-num', () => digit(3))}
            {b('+', 'calc-op', () => handleOp('+'))}
            {b('0', 'calc-num calc-zero', () => digit(0))}
            {b('.', 'calc-num', decimal)}
            {b('=', 'calc-op calc-eq', handleEq)}
          </div>
        </div>
      </div>
    </>
  )
}
