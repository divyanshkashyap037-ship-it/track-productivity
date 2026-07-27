import { useState } from 'react'
import { fetchRandomQuote } from '../api/quotes'

export default function Motivation({ onBack }) {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleFetch = async () => {
    setLoading(true)
    setQuote(null)
    const result = await fetchRandomQuote()
    setQuote(result)
    setLoading(false)
  }

  return (
    <>
      <div className="feature-header">
        <button className="back-btn" onClick={onBack}><i className="ri-arrow-left-line"></i></button>
        <h2>Motivation</h2>
      </div>
      <div className="feature-body">
        <div className="quote-body">
          <div className="quote-display">
            {loading ? (
              <div className="loading">
                <div className="spinner"></div> Finding wisdom...
              </div>
            ) : quote ? (
              <>
                <p className="quote-text-lg">&ldquo;{quote.quote}&rdquo;</p>
                <p className="quote-author">&mdash; {quote.author}</p>
              </>
            ) : (
              <p className="quote-placeholder"><i className="ri-quill-pen-line"></i> Click below to get inspired.</p>
            )}
          </div>
          <button className="btn btn-primary" onClick={handleFetch} disabled={loading}>
            <i className="ri-refresh-line"></i> New Quote
          </button>
        </div>
      </div>
    </>
  )
}
