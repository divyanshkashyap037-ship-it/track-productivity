const fallbackQuotes = [
  { quote: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { quote: 'Believe you can and you\'re halfway there.', author: 'Theodore Roosevelt' },
  { quote: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt' },
  { quote: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', author: 'Winston Churchill' },
  { quote: 'The only impossible journey is the one you never begin.', author: 'Tony Robbins' },
  { quote: 'Everything you\'ve ever wanted is on the other side of fear.', author: 'George Addair' },
  { quote: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius' },
  { quote: 'Hardships often prepare ordinary people for an extraordinary destiny.', author: 'C.S. Lewis' },
]

export const fetchRandomQuote = async () => {
  try {
    const res = await fetch('https://dummyjson.com/quotes/random')
    if (!res.ok) throw new Error()
    const data = await res.json()
    if (data?.quote) return data
    throw new Error()
  } catch {
    return fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)]
  }
}
